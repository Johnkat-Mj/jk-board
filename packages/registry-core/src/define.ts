import path from "node:path";
import type { Access, ItemType, JkItem, JkRegistryItem } from "./types.ts";
import { qualify } from "./types.ts";

export type PackageRegistryConfig = {
	/** Namespace CLI : `@jk-board` pour le free, `@jk-pro` pour le paywall. */
	scope: string;
	access: Access;
	/** Racine disque des sources, typiquement `new URL("./", import.meta.url)`. */
	sourceRoot: string;
	/** Prefixe affiche dans `files[].path` — sert de provenance, pas de resolution. */
	sourceLabel: string;
	/** Type shadcn par defaut des items du package. */
	defaultType: ItemType;
	/** Chemin d'installation chez le consommateur, a partir du chemin relatif source. */
	target: (relativePath: string) => string;
};

export type DefineInput = {
	name: string;
	title?: string;
	description?: string;
	/** Chemins relatifs a `sourceRoot`. Le premier est le fichier principal. */
	files: string[];
	/**
	 * Cibles d'installation, alignees sur `files`. A ne renseigner que lorsque la
	 * regle du package ne suffit pas — un bloc `auth/signin.tsx` qui s'installe en
	 * `components/login.tsx`, par exemple.
	 */
	targets?: string[];
	type?: ItemType;
	/** Type shadcn par fichier, aligne sur `files`. Un item `base` melange css et lib. */
	fileTypes?: ItemType[];
	/** Paquets npm. */
	dependencies?: string[];
	/** Autres items du registry, qualifies — utiliser `ref()` / `proRef()`. */
	registryDependencies?: string[];
	cssVars?: JkItem["cssVars"];
	css?: JkItem["css"];
	meta?: Record<string, unknown>;
	docs?: string;
	categories?: string[];
};

const humanize = (name: string) =>
	name
		.split(/[-/]/)
		.filter(Boolean)
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(" ");

export function createPackageRegistry(config: PackageRegistryConfig) {
	const define = (input: DefineInput): JkRegistryItem => {
		// Un item `registry:style` peut n'etre qu'un jeu de variables CSS (un theme).
		// Tout le reste doit livrer au moins un fichier.
		if (input.files.length === 0 && !input.cssVars && !input.css) {
			throw new Error(
				`[registry] ${input.name} : ni fichier, ni cssVars, ni css.`,
			);
		}

		const type = input.type ?? config.defaultType;

		return {
			name: input.name,
			type,
			title: input.title ?? humanize(input.name),
			description: input.description ?? `${humanize(input.name)} — jk-board`,
			files: input.files.map((file, position) => ({
				path: `${config.sourceLabel}/${file}`,
				type: input.fileTypes?.[position] ?? type,
				target: input.targets?.[position] ?? config.target(file),
			})),
			...(input.dependencies ? { dependencies: input.dependencies } : {}),
			...(input.registryDependencies
				? { registryDependencies: input.registryDependencies }
				: {}),
			...(input.cssVars ? { cssVars: input.cssVars } : {}),
			...(input.css ? { css: input.css } : {}),
			...(input.meta ? { meta: input.meta } : {}),
			...(input.docs ? { docs: input.docs } : {}),
			...(input.categories ? { categories: input.categories } : {}),
			access: config.access,
			scope: config.scope,
			sources: input.files.map((file) => path.join(config.sourceRoot, file)),
		};
	};

	/** Reference un item du meme package. */
	const ref = (name: string) => qualify(config.scope, name);

	return { define, ref };
}

/** Reference un item free depuis n'importe quel package (y compris le pro). */
export const freeRef = (name: string) => qualify("@jk-board", name);
/** Reference un item pro. Interdit depuis un package free — `validate` le verifie. */
export const proRef = (name: string) => qualify("@jk-pro", name);
