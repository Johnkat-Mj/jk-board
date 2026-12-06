#!/usr/bin/env bun
/**
 * Usage : bun bin/validate.ts <module exportant `registries`>
 * Sort en code 1 des le premier probleme — a brancher en CI sur le repo public
 * comme sur le prive.
 */
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { JkRegistry } from "../src/types.ts";
import { validate } from "../src/validate.ts";

const target = process.argv[2];
if (!target) {
	console.error("usage: validate.ts <chemin du module de catalogue>");
	process.exit(2);
}

// Resolu depuis le repertoire d'appel, pas depuis ce fichier.
const moduleUrl = pathToFileURL(path.resolve(process.cwd(), target)).href;
const loaded = (await import(moduleUrl)) as { registries?: JkRegistry[] };
if (!loaded.registries) {
	console.error(`${target} n'exporte pas \`registries\`.`);
	process.exit(2);
}

const problems = validate(loaded.registries);
const total = loaded.registries.reduce(
	(sum, registry) => sum + registry.items.length,
	0,
);

if (problems.length === 0) {
	console.log(`registry ok — ${total} items, 0 probleme`);
	process.exit(0);
}

for (const problem of problems) {
	console.error(`  ${problem.item}: ${problem.message}`);
}
console.error(`\n${problems.length} probleme(s) sur ${total} items`);
process.exit(1);
