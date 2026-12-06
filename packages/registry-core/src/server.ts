import { normalizeName } from "./resolve.ts";
import type { Access, JkItem, Registry } from "./types.ts";

export type AccessResolver = (request: Request) => Access | Promise<Access>;

/**
 * Le minimum dont le handler a besoin. Volontairement une interface et non le
 * type de retour de `createRegistry` : le serveur empaquete sert un catalogue
 * embarque, qui expose la meme surface sans jamais toucher au disque.
 */
export interface RegistrySource {
	index: (access: Access) => Registry;
	item: (name: string, access: Access) => Promise<JkItem | null>;
}

const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: {
			"content-type": "application/json; charset=utf-8",
			// Le CLI shadcn fetche sans credentials : l'origine doit etre ouverte.
			"access-control-allow-origin": "*",
			"cache-control":
				status === 200 ? "public, max-age=60, s-maxage=300" : "no-store",
		},
	});

/**
 * Handler agnostique du framework, partage par le site public et le site prive.
 * Le seul point de divergence est `resolveAccess` : le depot public renvoie
 * toujours "free", le prive inspecte un jeton de licence.
 */
export function createRegistryHandler(options: {
	registry: RegistrySource;
	resolveAccess?: AccessResolver;
}) {
	const resolveAccess = options.resolveAccess ?? (() => "free" as Access);

	return async (request: Request, rawName?: string): Promise<Response> => {
		const access = await resolveAccess(request);

		// `/r` et `/r/registry.json` renvoient l'index visible par l'appelant.
		if (!rawName || normalizeName(rawName) === "registry") {
			return json(options.registry.index(access));
		}

		const item = await options.registry.item(rawName, access);
		if (!item) {
			// Un item pro est indistinguable d'un item inexistant : on ne revele pas
			// le catalogue paye a un appelant qui n'y a pas droit.
			return json({ error: "Registry item not found" }, 404);
		}

		return json(item);
	};
}

/**
 * Verification de licence par jeton porteur. Accepte l'en-tete `Authorization:
 * Bearer <jeton>` (ce que `shadcn` envoie quand le registre est configure avec un
 * header) et, en repli, `?token=`.
 *
 * `verify` est fourni par l'application : c'est elle qui parle a la base des
 * licences. Toute erreur retombe sur "free" — on ne donne jamais l'acces par defaut.
 */
export function bearerAccess(
	verify: (token: string) => boolean | Promise<boolean>,
): AccessResolver {
	return async (request) => {
		const header = request.headers.get("authorization");
		const fromHeader = header?.toLowerCase().startsWith("bearer ")
			? header.slice(7).trim()
			: undefined;
		const fromQuery =
			new URL(request.url).searchParams.get("token") ?? undefined;
		const token = fromHeader ?? fromQuery;

		if (!token) return "free";

		try {
			return (await verify(token)) ? "pro" : "free";
		} catch {
			return "free";
		}
	};
}
