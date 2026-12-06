import { readFile } from "node:fs/promises";
import type {
	Access,
	JkItem,
	JkRegistry,
	JkRegistryItem,
	Registry,
} from "./types.ts";

export type RegistryMeta = {
	name: string;
	homepage: string;
	author?: string;
};

/** Retire les champs internes : le consommateur ne doit voir que du schema shadcn. */
const strip = (item: JkRegistryItem): JkItem => {
	const { access: _access, scope: _scope, sources: _sources, ...rest } = item;
	return rest;
};

const visible = (item: JkRegistryItem, access: Access) =>
	access === "pro" || item.access === "free";

/** `button`, `button.json` et `@jk-board/button` designent le meme item. */
export const normalizeName = (raw: string) => {
	const withoutExt = raw.replace(/\.json$/, "");
	const slash = withoutExt.lastIndexOf("/");
	return slash === -1 ? withoutExt : withoutExt.slice(slash + 1);
};

export function createRegistry(meta: RegistryMeta, registries: JkRegistry[]) {
	const items = registries.flatMap((registry) => registry.items);
	const byName = new Map<string, JkRegistryItem>();

	for (const item of items) {
		if (byName.has(item.name)) {
			throw new Error(`[registry] nom d'item duplique : ${item.name}`);
		}
		byName.set(item.name, item);
	}

	const list = (access: Access) =>
		items.filter((item) => visible(item, access));

	/** Index sans contenu de fichier — c'est ce que sert `/r/registry.json`. */
	const index = (access: Access): Registry => ({
		$schema: "https://ui.shadcn.com/schema/registry.json",
		name: meta.name,
		homepage: meta.homepage,
		...(meta.author ? { author: meta.author } : {}),
		// Seul endroit ou l'on affirme la conformite au schema shadcn : `RegistryItem`
		// y est une union discriminee, que `JkItem` satisfait champ par champ sans
		// que TypeScript puisse le prouver structurellement.
		items: list(access).map(strip) as Registry["items"],
	});

	/**
	 * Item complet, contenu des fichiers lu sur le disque a la demande.
	 * Renvoie `null` si l'item n'existe pas OU si l'appelant n'y a pas droit :
	 * un item pro est indistinguable d'un item inexistant pour un appelant free.
	 */
	const item = async (
		rawName: string,
		access: Access,
	): Promise<JkItem | null> => {
		const found = byName.get(normalizeName(rawName));
		if (!found || !visible(found, access)) return null;

		const files = await Promise.all(
			(found.files ?? []).map(async (file, position) => {
				const source = found.sources[position];
				if (!source) {
					throw new Error(
						`[registry] ${found.name} : source manquante pour ${file.path}`,
					);
				}
				return { ...file, content: await readFile(source, "utf8") };
			}),
		);

		return { ...strip(found), files };
	};

	return { index, item, list, all: () => items };
}

export type ResolvedRegistry = ReturnType<typeof createRegistry>;
