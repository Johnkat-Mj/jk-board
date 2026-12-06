import { createPackageRegistry } from "@jk-board/registry-core";

/** Un theme est un jeu de variables CSS ; le fichier .css sert au site, pas au CLI. */
export const { define, ref } = createPackageRegistry({
	scope: "@jk-board",
	access: "free",
	sourceRoot: new URL("./src/", import.meta.url).pathname,
	sourceLabel: "free/packages/themes/src",
	defaultType: "registry:style",
	target: (relative) => `styles/themes/${relative}`,
});
