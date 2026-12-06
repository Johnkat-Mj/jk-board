import { normalizeName, type RegistryMeta } from "./resolve.ts";
import type { Access, JkItem, Registry } from "./types.ts";

/**
 * Catalogue dont le contenu des fichiers est deja inline.
 *
 * `createRegistry` lit les sources sur le disque a la demande : parfait en
 * developpement et pour generer le registry statique, inutilisable dans un
 * serveur empaquete, ou les `.tsx` du monorepo n'existent plus. On resout donc
 * au build et on embarque le resultat.
 */
export type EmbeddedItem = JkItem & { access: Access; scope: string };

export type EmbeddedPayload = {
	meta: RegistryMeta;
	items: EmbeddedItem[];
};

const strip = (item: EmbeddedItem): JkItem => {
	const { access: _access, scope: _scope, ...rest } = item;
	return rest;
};

const visible = (item: EmbeddedItem, access: Access) =>
	access === "pro" || item.access === "free";

export function createEmbeddedRegistry(payload: EmbeddedPayload) {
	const byName = new Map(payload.items.map((item) => [item.name, item]));

	const list = (access: Access) =>
		payload.items.filter((item) => visible(item, access));

	const index = (access: Access): Registry => ({
		$schema: "https://ui.shadcn.com/schema/registry.json",
		name: payload.meta.name,
		homepage: payload.meta.homepage,
		...(payload.meta.author ? { author: payload.meta.author } : {}),
		items: list(access).map(strip) as Registry["items"],
	});

	const item = async (
		rawName: string,
		access: Access,
	): Promise<JkItem | null> => {
		const found = byName.get(normalizeName(rawName));
		if (!found || !visible(found, access)) return null;
		return strip(found);
	};

	return { index, item, list, all: () => payload.items };
}
