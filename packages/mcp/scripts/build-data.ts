/**
 * Genere dist/data.json : le registry construit (public/r), la documentation
 * MDX de free/content et le code des demos de free/examples. Les demos sont
 * inlinees a la place de leurs <ComponentPreview>, pour qu'un assistant lise
 * du vrai code et pas une balise vide.
 *
 *   bun run --cwd free/apps/preview registry:build   # d'abord
 *   bun run --cwd free/packages/mcp build
 */
import {
	mkdirSync,
	readdirSync,
	readFileSync,
	statSync,
	writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import type { Data, DocPage, ItemKind, RegistryEntry } from "../src/types";

const here = dirname(fileURLToPath(import.meta.url));
const FREE = join(here, "../../..");
const R = join(FREE, "apps/preview/public/r");
const CONTENT = join(FREE, "content");
const EXAMPLES = join(FREE, "examples");
const REGISTRY_URL = "https://jk-board.unoforge.com/r/{name}.json";

const walk = (dir: string, ext: string): string[] =>
	readdirSync(dir).flatMap((entry) => {
		const p = join(dir, entry);
		return statSync(p).isDirectory()
			? walk(p, ext)
			: p.endsWith(ext)
				? [p]
				: [];
	});

// ------------------------------------------------------------------ registry
const kindOf = (type: string, name: string): ItemKind =>
	type === "registry:block"
		? "block"
		: type === "registry:style"
			? name === "base"
				? "base"
				: "theme"
			: type === "registry:hook"
				? "hook"
				: "component";

let index: { items: { name: string; type: string; categories?: string[] }[] };
try {
	index = JSON.parse(readFileSync(join(R, "registry.json"), "utf8"));
} catch {
	console.error(
		`Registry introuvable dans ${R} : lancer d'abord \`bun run --cwd free/apps/preview registry:build\`.`,
	);
	process.exit(1);
}

const items: RegistryEntry[] = index.items.map((it) => {
	const full = JSON.parse(readFileSync(join(R, `${it.name}.json`), "utf8"));
	return {
		name: it.name,
		kind: kindOf(it.type, it.name),
		title: full.title ?? it.name,
		description: full.description ?? "",
		dependencies: full.dependencies ?? [],
		registryDependencies: (full.registryDependencies ?? []).map((d: string) =>
			d.replace(/^@jk-board\//, ""),
		),
		categories: full.categories ?? it.categories ?? [],
		files: (full.files ?? [])
			.filter((f: { content?: string }) => f.content)
			.map((f: { target?: string; path: string; content: string }) => ({
				target: f.target ?? f.path,
				content: f.content,
			})),
	};
});

// ------------------------------------------------------------------ demos
const examples = new Map<string, string>();
for (const file of walk(EXAMPLES, ".tsx")) {
	const name =
		file
			.split("/")
			.pop()
			?.replace(/\.tsx$/, "") ?? "";
	examples.set(name, readFileSync(file, "utf8").trim());
}

// ------------------------------------------------------------------ docs
const frontMatter = (src: string) => {
	const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
	const meta: Record<string, string> = {};
	const links: string[] = [];
	if (m) {
		let inLinks = false;
		for (const line of m[1].split("\n")) {
			const kv = line.match(/^(\w+):\s*(.*)$/);
			if (kv) {
				inLinks = kv[1] === "links";
				if (!inLinks) meta[kv[1]] = kv[2].replace(/^["']|["']$/g, "");
			} else if (inLinks && line.trim().startsWith("-")) {
				links.push(line.trim().replace(/^-\s*/, ""));
			}
		}
	}
	return { meta, links, body: m ? src.slice(m[0].length) : src };
};

const toMarkdown = (body: string) =>
	body
		// Demo -> son code source.
		.replace(
			/<ComponentPreview[^>]*component=["']examples\.([\w-]+)["'][^>]*\/>/g,
			(_, name: string) => {
				const code = examples.get(name);
				return code ? `\`\`\`tsx\n${code}\n\`\`\`` : "";
			},
		)
		// Commande d'installation.
		.replace(
			/<Terminal[^>]*command=["']([^"']+)["'][^>]*\/>/g,
			"```bash\n$1\n```",
		)
		// Cartes de liens de l'index : une ligne de liste.
		.replace(
			/<Reference\s+href=["']([^"']+)["']\s+title=["']([^"']+)["']\s+description=["']([^"']*)["']\s*\/>/g,
			"- [$2]($1): $3",
		)
		.replace(/<\/?ReferencesGrid>/g, "")
		// Autres blocs JSX de mise en page : retires.
		.replace(/<LinksGrid[\s\S]*?\/>/g, "")
		.replace(/\n{3,}/g, "\n\n")
		.trim();

const docs: DocPage[] = walk(CONTENT, ".mdx").map((file) => {
	const { meta, links, body } = frontMatter(readFileSync(file, "utf8"));
	const path = relative(CONTENT, file)
		.replace(/\.mdx$/, "")
		.replace(/\/index$/, "");
	return {
		path,
		title: meta.title ?? path,
		description: meta.description ?? "",
		group: meta.group,
		keywords: meta.keywords,
		links,
		markdown: toMarkdown(body),
	};
});

// Les descriptions de remplissage du registry (« jk-board X Component ») cedent la
// place a celle de la page de doc, quand elle existe.
const docDescription = new Map(docs.map((doc) => [doc.path, doc.description]));
for (const item of items) {
	const fromDoc = docDescription.get(`components/${item.name}`);
	if (
		fromDoc &&
		(!item.description || /^jk-board .* component$/i.test(item.description))
	) {
		item.description = fromDoc;
	}
}

const data: Data = {
	generatedAt: new Date().toISOString(),
	registryUrl: REGISTRY_URL,
	items,
	docs,
};
mkdirSync(join(here, "../dist"), { recursive: true });
writeFileSync(join(here, "../dist/data.json"), JSON.stringify(data));
console.log(
	`data.json : ${items.length} items, ${docs.length} pages, ${examples.size} demos`,
);
