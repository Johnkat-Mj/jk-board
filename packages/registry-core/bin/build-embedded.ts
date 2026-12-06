#!/usr/bin/env bun
/**
 * Resout un palier du catalogue et ecrit le resultat, contenu des fichiers
 * inline, dans un module JSON importe par le serveur.
 *
 * Necessaire parce qu'un serveur empaquete n'a plus acces aux sources du
 * monorepo : sans cela, un item pro demande avec une licence valide echoue en
 * 500 alors qu'il fonctionne en developpement.
 *
 * Usage : bun bin/build-embedded.ts <module de catalogue> <fichier.json> [palier]
 *         palier = "pro" (defaut, n'embarque que le paye) ou "all"
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { EmbeddedItem, EmbeddedPayload } from "../src/embedded.ts";
import { createRegistry, type RegistryMeta } from "../src/resolve.ts";
import type { JkRegistry } from "../src/types.ts";

const [target, outFile, tier = "pro"] = process.argv.slice(2);
if (!target || !outFile) {
	console.error(
		"usage: build-embedded.ts <module de catalogue> <fichier.json> [pro|all]",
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
const wanted = registry
	.list("pro")
	.filter((entry) => tier === "all" || entry.access === "pro");

const items: EmbeddedItem[] = [];
for (const entry of wanted) {
	const resolved = await registry.item(entry.name, "pro");
	if (!resolved) continue;
	items.push({ ...resolved, access: entry.access, scope: entry.scope });
}

const payload: EmbeddedPayload = { meta: loaded.freeMeta, items };
const out = path.resolve(process.cwd(), outFile);
await mkdir(path.dirname(out), { recursive: true });
await writeFile(out, `${JSON.stringify(payload, null, 2)}\n`);

console.log(`${outFile} — ${items.length} items embarques (palier : ${tier})`);
