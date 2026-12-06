import type { Registry, RegistryItem } from "shadcn/schema";

export type { Registry, RegistryItem };

/** Palier d'acces. Determine qui peut telecharger l'item, pas ou il vit. */
export type Access = "free" | "pro";

/**
 * `RegistryItem` du schema shadcn est une UNION discriminee par `type` : un objet
 * dont le `type` est l'union complete n'est assignable a aucun de ses membres.
 * On decrit donc la forme que jk-board produit reellement, et la conformite au schema
 * est affirmee une seule fois, au moment de servir (voir `resolve.ts`).
 */
export type ItemType = NonNullable<RegistryItem["type"]>;

export type JkFile = {
	path: string;
	type: ItemType;
	target?: string;
	content?: string;
};

/** Forme servie au consommateur — du schema shadcn, sans champ interne. */
export type JkItem = {
	name: string;
	type: ItemType;
	title: string;
	description: string;
	files: JkFile[];
	dependencies?: string[];
	registryDependencies?: string[];
	cssVars?: Record<string, Record<string, string>>;
	css?: Record<string, unknown>;
	meta?: Record<string, unknown>;
	docs?: string;
	categories?: string[];
};

/**
 * Item tel qu'on le DECLARE. `access`, `scope` et `sources` sont internes : ils
 * servent au filtrage, a la resolution des references croisees et a la lecture
 * disque, et sont retires avant de servir le JSON.
 */
export type JkRegistryItem = JkItem & {
	access: Access;
	scope: string;
	/** Chemins absolus sur le disque, alignes sur `files`. Jamais serialises. */
	sources: string[];
};

export type JkRegistry = {
	items: JkRegistryItem[];
};

/** Reference qualifiee telle qu'elle apparait dans `registryDependencies`. */
export const qualify = (scope: string, name: string) => `${scope}/${name}`;
