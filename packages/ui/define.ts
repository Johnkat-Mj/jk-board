import { createPackageRegistry } from "@jk-board/registry-core";

/** Un composant `X.tsx` s'installe toujours en `components/jk/X.tsx`. */
export const { define, ref } = createPackageRegistry({
	scope: "@jk-board",
	access: "free",
	sourceRoot: new URL("./src/", import.meta.url).pathname,
	sourceLabel: "free/packages/ui/src",
	defaultType: "registry:ui",
	target: (relative) => `components/jk/${relative}`,
});
