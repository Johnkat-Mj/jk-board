#!/usr/bin/env node
/**
 * Serveur MCP de jk-board. Il donne a un assistant les faits dont il a besoin
 * pour ecrire du code jk-board juste : la liste des composants, blocs et
 * themes, leur doc avec les exemples en code, leur source, leurs dependances
 * et la commande d'installation. Tout est embarque (dist/data.json) : pas de
 * reseau, et les reponses correspondent a la version installee.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import type { Data, DocPage, RegistryEntry } from "./types";

const here = dirname(fileURLToPath(import.meta.url));
const data: Data = JSON.parse(readFileSync(join(here, "data.json"), "utf8"));

const byName = new Map(data.items.map((item) => [item.name, item]));
const docByPath = new Map(data.docs.map((doc) => [doc.path, doc]));

const install = (name: string) => `npx shadcn@latest add @jk-board/${name}`;
const text = (value: string) => ({
	content: [{ type: "text" as const, text: value }],
});

/** Le nom le plus proche, pour repondre « vouliez-vous dire » plutot que rien. */
const suggest = (name: string, pool: string[]) => {
	const q = name.toLowerCase().replace(/[^a-z0-9]/g, "");
	return pool
		.filter((candidate) => {
			const c = candidate.replace(/[^a-z0-9]/g, "");
			return c.includes(q) || q.includes(c);
		})
		.slice(0, 5);
};

const notFound = (what: string, name: string, pool: string[]) => {
	const near = suggest(name, pool);
	return text(
		`No ${what} named "${name}".${near.length ? ` Did you mean: ${near.join(", ")}?` : ""} Use the list tools to see every name.`,
	);
};

const header = (item: RegistryEntry) =>
	[
		`# ${item.title} (${item.name})`,
		item.description,
		"",
		`Install: \`${install(item.name)}\``,
		item.registryDependencies.length
			? `Also installs: ${item.registryDependencies.map((d) => `\`${d}\``).join(", ")}`
			: "",
		item.dependencies.length
			? `npm packages: ${item.dependencies.map((d) => `\`${d}\``).join(", ")}`
			: "",
		`Files: ${item.files.map((f) => `\`${f.target}\``).join(", ")}`,
	]
		.filter(Boolean)
		.join("\n");

const source = (item: RegistryEntry) =>
	item.files
		.map((f) => `## ${f.target}\n\n\`\`\`tsx\n${f.content.trim()}\n\`\`\``)
		.join("\n\n");

const server = new McpServer(
	{ name: "jk-board", version: "0.1.0" },
	{
		instructions: [
			"jk-board is a library of React components and blocks built on React Aria Components and Tailwind CSS v4, installed with the shadcn CLI.",
			"Before writing jk-board code: find the component with `search` or `list_components`, then read it with `get_component` (its documentation and real examples).",
			"Never invent a component, prop, variant or block name: if a tool does not return it, it does not exist.",
			'Install with `npx shadcn@latest add @jk-board/<name>`. The project\'s components.json needs the registry: "@jk-board": "https://jk-board.unoforge.com/r/{name}.json" (see `get_docs` with page "installation").',
			"Imports use the installed paths: `@/components/jk/<name>`, `@/lib/utils`. Components are React Aria Components: use their props (isDisabled, onPress, selectedKeys...) and render props, not DOM equivalents.",
		].join("\n"),
	},
);

server.registerTool(
	"list_components",
	{
		title: "List components",
		description:
			"Every jk-board UI component: name, title, one-line description and documentation group.",
		inputSchema: {
			group: z
				.string()
				.optional()
				.describe(
					'Keep one documentation group, e.g. "Form Inputs", "Overlays & Disclosure", "Collections", "Color".',
				),
		},
		annotations: { readOnlyHint: true },
	},
	async ({ group }) => {
		const rows = data.items
			.filter((item) => item.kind === "component")
			.map((item) => ({ item, doc: docByPath.get(`components/${item.name}`) }))
			.filter(
				({ doc }) =>
					!group || doc?.group?.toLowerCase() === group.toLowerCase(),
			)
			.map(
				({ item, doc }) =>
					`- ${item.name} — ${doc?.description || item.description}${doc?.group ? ` [${doc.group}]` : ""}`,
			);
		return text(
			rows.length ? rows.join("\n") : `No component in group "${group}".`,
		);
	},
);

server.registerTool(
	"list_blocks",
	{
		title: "List blocks",
		description:
			"Every jk-board block (complete sections: sign-in, sidebars, dashboard cards, tables...) with its categories.",
		inputSchema: {
			category: z
				.string()
				.optional()
				.describe(
					'Keep one category, e.g. "auth", "sidebar", "dashboard", "table".',
				),
		},
		annotations: { readOnlyHint: true },
	},
	async ({ category }) => {
		const rows = data.items
			.filter((item) => item.kind === "block")
			.filter(
				(item) => !category || item.categories.includes(category.toLowerCase()),
			)
			.map(
				(item) =>
					`- ${item.name} — ${item.description} [${item.categories.join(", ")}]`,
			);
		return text(
			rows.length ? rows.join("\n") : `No block in category "${category}".`,
		);
	},
);

server.registerTool(
	"list_themes",
	{
		title: "List themes",
		description:
			"The color themes and the base item. A theme writes the full palette (shadcn variables plus jk-board tokens).",
		annotations: { readOnlyHint: true },
	},
	async () =>
		text(
			data.items
				.filter((item) => item.kind === "theme" || item.kind === "base")
				.map(
					(item) =>
						`- ${item.name} — ${item.description} — \`${install(item.name)}\``,
				)
				.join("\n"),
		),
);

server.registerTool(
	"search",
	{
		title: "Search",
		description:
			'Search components, blocks, themes and documentation pages by keyword (e.g. "date range", "drag and drop", "sidebar", "dark mode").',
		inputSchema: {
			query: z.string().min(1),
			limit: z.number().int().min(1).max(30).optional(),
		},
		annotations: { readOnlyHint: true },
	},
	async ({ query, limit = 10 }) => {
		const escapeRegExp = (t: string) =>
			t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		// Correspondance en debut de mot : « drop » trouve drop-zone, pas dropdown... sauf au debut.
		const terms = query
			.toLowerCase()
			.split(/\s+/)
			.filter(Boolean)
			.map((t) => new RegExp(`(^|[^a-z0-9])${escapeRegExp(t)}`, "i"));
		const score = (fields: (string | undefined)[], weights: number[]) =>
			terms.reduce(
				(sum, term) =>
					sum +
					fields.reduce(
						(s, field, i) => s + (field && term.test(field) ? weights[i] : 0),
						0,
					),
				0,
			);
		const results = [
			...data.items.map((item) => {
				const doc = docByPath.get(`components/${item.name}`);
				return {
					label: `${item.kind}: ${item.name} — ${doc?.description || item.description}`,
					score: score(
						[
							item.name,
							item.title,
							doc?.keywords,
							item.description,
							doc?.markdown,
						],
						[8, 6, 4, 3, 1],
					),
				};
			}),
			...data.docs
				.filter((doc) => doc.path.startsWith("docs/"))
				.map((doc) => ({
					label: `docs: ${doc.path.slice(5)} — ${doc.description}`,
					score: score(
						[doc.title, doc.keywords, doc.description, doc.markdown],
						[6, 4, 3, 1],
					),
				})),
		]
			.filter((r) => r.score > 0)
			.sort((a, b) => b.score - a.score)
			.slice(0, limit);
		return text(
			results.length
				? results.map((r) => `- ${r.label}`).join("\n")
				: `Nothing matches "${query}".`,
		);
	},
);

server.registerTool(
	"get_component",
	{
		title: "Get component",
		description:
			"A component's documentation with its real examples as code, plus the install command, the npm packages and the jk-board items it depends on.",
		inputSchema: {
			name: z
				.string()
				.describe('Registry name, e.g. "select", "date-picker", "grid-list".'),
		},
		annotations: { readOnlyHint: true },
	},
	async ({ name }) => {
		const item = byName.get(name);
		const doc: DocPage | undefined = docByPath.get(`components/${name}`);
		if (!item && !doc) return notFound("component", name, [...byName.keys()]);
		return text(
			[
				item ? header(item) : `# ${doc?.title}`,
				doc?.links.length ? `\nReferences: ${doc.links.join(" · ")}` : "",
				doc ? `\n${doc.markdown}` : "",
				"\nThe full source is available with `get_source`.",
			].join("\n"),
		);
	},
);

server.registerTool(
	"get_source",
	{
		title: "Get source",
		description:
			"The exact files the shadcn CLI installs for a component, block, theme or the base item.",
		inputSchema: { name: z.string() },
		annotations: { readOnlyHint: true },
	},
	async ({ name }) => {
		const item = byName.get(name);
		if (!item) return notFound("registry item", name, [...byName.keys()]);
		return text(`${header(item)}\n\n${source(item)}`);
	},
);

server.registerTool(
	"get_docs",
	{
		title: "Get documentation page",
		description:
			'A documentation page as Markdown: "installation", "theme", "theme/colors", "theme/buttons", "dark-mode", "migration", "ai"... Without a page, lists them all.',
		inputSchema: { page: z.string().optional() },
		annotations: { readOnlyHint: true },
	},
	async ({ page }) => {
		const pages = data.docs.filter((doc) => doc.path.startsWith("docs/"));
		if (!page)
			return text(
				pages
					.map((doc) => `- ${doc.path.slice(5)} — ${doc.description}`)
					.join("\n"),
			);
		const doc = docByPath.get(`docs/${page.replace(/^\/?docs\//, "")}`);
		if (!doc)
			return notFound(
				"documentation page",
				page,
				pages.map((d) => d.path.slice(5)),
			);
		return text(`# ${doc.title}\n\n${doc.description}\n\n${doc.markdown}`);
	},
);

await server.connect(new StdioServerTransport());
