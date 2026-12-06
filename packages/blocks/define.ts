import { createPackageRegistry } from "@jk-board/registry-core";

/**
 * Un bloc vit sous une arborescence de categories (`application/auth/signin.tsx`)
 * mais s'installe a plat. La regle par defaut aplatit ; `targets` corrige au cas par cas.
 */
export const { define, ref } = createPackageRegistry({
	scope: "@jk-board",
	access: "free",
	sourceRoot: new URL("./src/", import.meta.url).pathname,
	sourceLabel: "free/packages/blocks/src",
	defaultType: "registry:block",
	target: (relative) => `components/${relative.split("/").pop()}`,
});
