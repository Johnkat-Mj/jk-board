import { existsSync, readFileSync } from "node:fs";
import type { JkRegistry, JkRegistryItem } from "./types.ts";
import { qualify } from "./types.ts";

export type Problem = { item: string; message: string };

/**
 * Invariants verifies :
 *  1. les noms sont uniques sur l'ensemble des paliers ;
 *  2. chaque fichier declare existe sur le disque ;
 *  3. chaque reference interne resout vers un item connu ;
 *  4. AUCUN item free ne depend d'un item pro — sinon `shadcn add @jk-board/x`
 *     casse chez un utilisateur sans licence ;
 *  5. deux fichiers d'un meme item n'ecrivent pas la meme cible ;
 *  6. fermeture des imports : tout import `@/...` d'une source est fourni par
 *     l'item lui-meme ou par ses `registryDependencies` (transitives), et tout
 *     paquet npm importe est declare dans `dependencies` ;
 *  7. `react` / `react-dom` ne sont jamais des `dependencies` : ce sont des
 *     peer deps du projet hote, `shadcn add` ne doit pas les (re)installer.
 */
export function validate(registries: JkRegistry[]): Problem[] {
	const problems: Problem[] = [];
	const items = registries.flatMap((registry) => registry.items);
	const byQualified = new Map<string, JkRegistryItem>();
	const seen = new Set<string>();

	for (const item of items) {
		if (seen.has(item.name)) {
			problems.push({ item: item.name, message: "nom duplique" });
		}
		seen.add(item.name);
		byQualified.set(qualify(item.scope, item.name), item);
	}

	for (const item of items) {
		item.sources.forEach((source, position) => {
			if (!existsSync(source)) {
				problems.push({
					item: item.name,
					message: `fichier absent du disque : ${item.files?.[position]?.path ?? source}`,
				});
			}
		});

		const targets = new Set<string>();
		for (const file of item.files ?? []) {
			if (!file.target) continue;
			if (targets.has(file.target)) {
				problems.push({
					item: item.name,
					message: `cible en collision : ${file.target}`,
				});
			}
			targets.add(file.target);
		}

		for (const dependency of item.registryDependencies ?? []) {
			if (!dependency.startsWith("@jk-")) continue;
			const target = byQualified.get(dependency);
			if (!target) {
				problems.push({
					item: item.name,
					message: `reference inconnue : ${dependency}`,
				});
				continue;
			}
			if (item.access === "free" && target.access === "pro") {
				problems.push({
					item: item.name,
					message: `un item free ne peut pas dependre de l'item pro ${dependency}`,
				});
			}
		}
	}

	for (const item of items) {
		problems.push(...checkImports(item, byQualified));
	}

	return problems;
}

const IMPORT = /(?:from|import)\s*(?:\(\s*)?["']([^"']+)["']/g;
const SOURCE_EXT = /\.(tsx?|css)$/;
// Seuls les modules sont analyses : un `@import` CSS n'est pas un import de module.
const SCANNED_EXT = /\.tsx?$/;
// Fournis par le projet hote ou par le runtime, jamais par l'item.
const HOST_PROVIDED = new Set(["react", "react-dom", "shadcn"]);

const packageName = (specifier: string) => {
	const parts = specifier.split("/");
	return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
};

/** Nom npm sans specificateur de version : `pkg@^1.2` -> `pkg`. */
const bareDependency = (dependency: string) =>
	dependency.replace(/(?<=.)@.*$/, "");

/** L'item et tout ce qu'il tire, transitivement. */
function closure(
	item: JkRegistryItem,
	byQualified: Map<string, JkRegistryItem>,
) {
	const out: JkRegistryItem[] = [];
	const visited = new Set<JkRegistryItem>();
	const walk = (current: JkRegistryItem) => {
		if (visited.has(current)) return;
		visited.add(current);
		out.push(current);
		for (const dependency of current.registryDependencies ?? []) {
			const next = byQualified.get(dependency);
			if (next) walk(next);
		}
	};
	walk(item);
	return out;
}

function checkImports(
	item: JkRegistryItem,
	byQualified: Map<string, JkRegistryItem>,
): Problem[] {
	const problems: Problem[] = [];
	const reachable = closure(item, byQualified);
	const provided = new Set<string>();
	const packages = new Set<string>();
	for (const member of reachable) {
		for (const file of member.files ?? []) {
			if (file.target) provided.add(file.target.replace(SOURCE_EXT, ""));
		}
		for (const dependency of member.dependencies ?? []) {
			packages.add(bareDependency(dependency));
		}
	}

	for (const dependency of item.dependencies ?? []) {
		const name = bareDependency(dependency);
		if (name === "react" || name === "react-dom") {
			problems.push({
				item: item.name,
				message: `\`${name}\` est une peer dependency du projet hote : a retirer de dependencies`,
			});
		}
	}

	const reported = new Set<string>();
	for (const source of item.sources) {
		if (!SCANNED_EXT.test(source) || !existsSync(source)) continue;
		const text = readFileSync(source, "utf8");
		for (const match of text.matchAll(IMPORT)) {
			const specifier = match[1];
			if (!specifier || reported.has(specifier)) continue;

			if (specifier.startsWith("@/")) {
				const wanted = specifier.slice(2);
				const found = provided.has(wanted) || provided.has(`${wanted}/index`);
				if (!found) {
					reported.add(specifier);
					problems.push({
						item: item.name,
						message: `import non fourni : ${specifier} (ni dans l'item, ni dans ses registryDependencies)`,
					});
				}
				continue;
			}

			if (specifier.startsWith(".") || specifier.startsWith("#/")) continue;
			if (specifier.startsWith("node:")) continue;
			const name = packageName(specifier);
			if (HOST_PROVIDED.has(name) || packages.has(name)) continue;
			reported.add(specifier);
			problems.push({
				item: item.name,
				message: `paquet non declare : ${name} (importe via ${specifier})`,
			});
		}
	}
	return problems;
}
