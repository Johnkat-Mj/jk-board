/**
 * Catalogue FREE. C'est le seul agregat que le depot public connait : il se
 * deploie tel quel (voir `apps/preview`) et sert de source unique au depot prive.
 */
import type { JkRegistry } from "@jk-board/registry-core";
import { blocksRegistry } from "./packages/blocks/registry.ts";
import { coreRegistry } from "./packages/core/registry.ts";
import { themesRegistry } from "./packages/themes/registry.ts";
import { uiRegistry } from "./packages/ui/registry.ts";

export const freeRegistries: JkRegistry[] = [
	coreRegistry,
	uiRegistry,
	blocksRegistry,
	themesRegistry,
];

/** Point d'entree attendu par `registry-core/bin/validate.ts`. */
export const registries = freeRegistries;

export const freeMeta = {
	name: "jk-board",
	homepage: "https://jk-board.unoforge.com",
	author: "Johnkat MJ <johnkatmj@gmail.com>",
};
