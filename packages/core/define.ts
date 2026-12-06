import { createPackageRegistry } from "@jk-board/registry-core";

/**
 * `base` : la fondation. Les fichiers gardent leur chemin d'installation historique
 * (`styles/jk-board/*.css`, `lib/*.ts`), donc la cible est le chemin relatif tel quel.
 */
export const { define, ref } = createPackageRegistry({
	scope: "@jk-board",
	access: "free",
	sourceRoot: new URL("./src/", import.meta.url).pathname,
	sourceLabel: "free/packages/core/src",
	defaultType: "registry:style",
	target: (relative) =>
		relative.startsWith("styles/")
			? `styles/jk-board/${relative.slice(7)}`
			: relative,
});
