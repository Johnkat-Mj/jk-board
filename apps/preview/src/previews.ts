import type { ComponentType } from "react";

type BlockModule = Record<string, unknown>;

/**
 * Tous les blocs, charges paresseusement. La cle est le chemin relatif a
 * `packages/blocks/src`, c'est-a-dire exactement `files[0]` de l'item du registry :
 * la preview se branche donc sur le registry sans table de correspondance.
 */
const modules = import.meta.glob<BlockModule>(
	"../../../packages/blocks/src/**/*.tsx",
);

const PREFIX = "../../../packages/blocks/src/";

const entries = new Map(
	Object.entries(modules).map(([path, load]) => [
		path.slice(PREFIX.length),
		load,
	]),
);

const isComponent = (value: unknown): value is ComponentType =>
	typeof value === "function" ||
	// forwardRef / memo : des objets porteurs d'un $$typeof.
	(typeof value === "object" && value !== null && "$$typeof" in value);

/**
 * Les blocs jk-board exportent un composant NOMME (`export const Login01 = ...`),
 * pas un `default`. On prend donc l'export par defaut s'il existe, sinon le premier
 * export qui ressemble a un composant — ce qui evite d'imposer une convention
 * d'export aux 41 blocs existants.
 */
export const previewFor = (registryPath: string) => {
	const relative = registryPath.replace(/^free\/packages\/blocks\/src\//, "");
	const load = entries.get(relative);
	if (!load) return undefined;

	return async () => {
		const module = await load();
		const candidate = module.default ?? Object.values(module).find(isComponent);
		if (!isComponent(candidate)) {
			throw new Error(`${relative} n'exporte aucun composant rendable.`);
		}
		return { default: candidate };
	};
};
