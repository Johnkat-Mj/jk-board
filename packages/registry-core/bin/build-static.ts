#!/usr/bin/env bun
/**
 * Ecrit le palier FREE en JSON statique : `registry.json` (l'index) plus un fichier
 * par item, contenu inline, pret a etre servi par un CDN.
 *
 * Le free n'a rien a proteger, donc rien ne justifie une fonction serveur pour lui.
 * Seul le palier pro passe par `createRegistryHandler`, ou le jeton est verifie.
 *
 * Usage : bun bin/build-static.ts <module de catalogue> <dossier de sortie>
 */
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createRegistry, type RegistryMeta } from "../src/resolve.ts";
import type { JkRegistry } from "../src/types.ts";

const [target, outDir] = process.argv.slice(2);
if (!target || !outDir) {
	console.error(
		"usage: build-static.ts <module de catalogue> <dossier de sortie>",
	);
	process.exit(2);
}

const moduleUrl = pathToFileURL(path.resolve(process.cwd(), target)).href;
const loaded = (await import(moduleUrl)) as {
	registries?: JkRegistry[];
	freeMeta?: RegistryMeta;
};

if (!loaded.registries || !loaded.freeMeta) {
	console.error(`${target} doit exporter \`registries\` et \`freeMeta\`.`);
	process.exit(2);
}

const registry = createRegistry(loaded.freeMeta, loaded.registries);
const out = path.resolve(process.cwd(), outDir);

// Ce dossier appartient entierement au generateur : on le vide avant d'ecrire.
// Sans cela, un item renomme ou supprime laisse derriere lui un JSON perime que
// le CDN continue de servir — c'est ainsi que 41 fichiers `block-*.json` au
// contenu vide avaient survecu a la reprise de l'ancien depot.
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const index = registry.index("free");
await writeFile(
	path.join(out, "registry.json"),
	`${JSON.stringify(index, null, 2)}\n`,
);

let written = 0;
for (const entry of registry.list("free")) {
	const item = await registry.item(entry.name, "free");
	if (!item) continue;
	await writeFile(
		path.join(out, `${entry.name}.json`),
		`${JSON.stringify(item, null, 2)}\n`,
	);
	written += 1;
}

console.log(`${outDir} — registry.json + ${written} items`);
