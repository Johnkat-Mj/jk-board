/** Les donnees que le serveur embarque, generees par scripts/build-data.ts. */

export type ItemKind = "component" | "block" | "theme" | "base" | "hook";

export interface RegistryFile {
	/** Chemin d'installation chez l'utilisateur (components/jk/button.tsx...). */
	target: string;
	content: string;
}

export interface RegistryEntry {
	name: string;
	kind: ItemKind;
	title: string;
	description: string;
	/** Paquets npm a installer. */
	dependencies: string[];
	/** Autres items jk-board installes avec celui-ci. */
	registryDependencies: string[];
	categories: string[];
	files: RegistryFile[];
}

export interface DocPage {
	/** components/button, docs/installation, docs/theme/colors... */
	path: string;
	title: string;
	description: string;
	group?: string;
	keywords?: string;
	links: string[];
	/** Markdown : chaque demo est remplacee par son code source. */
	markdown: string;
}

export interface Data {
	generatedAt: string;
	registryUrl: string;
	items: RegistryEntry[];
	docs: DocPage[];
}
