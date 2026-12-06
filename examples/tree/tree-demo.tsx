"use client";

import { Collection } from "react-aria-components";
import { Badge } from "@/components/jk/badge";
import { Tree, TreeItem } from "@/components/jk/tree";

type Node = { id: string; name: string; children?: Node[]; badge?: string };

const files: Node[] = [
	{
		id: "src",
		name: "src",
		children: [
			{
				id: "components",
				name: "components",
				children: [
					{ id: "button", name: "button.tsx" },
					{ id: "tree", name: "tree.tsx", badge: "new" },
				],
			},
			{ id: "lib", name: "lib", children: [{ id: "utils", name: "utils.ts" }] },
			{ id: "main", name: "main.tsx" },
		],
	},
	{
		id: "public",
		name: "public",
		children: [{ id: "favicon", name: "favicon.svg" }],
	},
	{ id: "package", name: "package.json" },
	{ id: "readme", name: "README.md" },
];

const fileIcon = (name: string) =>
	name.endsWith(".tsx") || name.endsWith(".ts")
		? "ph--file-ts"
		: name.endsWith(".json")
			? "ph--brackets-curly"
			: name.endsWith(".md")
				? "ph--file-text"
				: "ph--file";

/** Un explorateur de fichiers : icones selon l'etat, badge en fin de ligne. */
export const TreeDemo = () => {
	return (
		<Tree
			aria-label="Files"
			items={files}
			selectionMode="single"
			defaultExpandedKeys={["src", "components"]}
			defaultSelectedKeys={["tree"]}
			className="max-w-xs"
		>
			{function renderItem(node: Node) {
				return (
					<TreeItem
						title={node.name}
						icon={({ isExpanded }) =>
							node.children ? (
								<span
									className={`iconify ${isExpanded ? "ph--folder-open" : "ph--folder"} text-amber-500`}
								/>
							) : (
								<span className={`iconify ${fileIcon(node.name)}`} />
							)
						}
						end={node.badge ? <Badge variant="info">{node.badge}</Badge> : null}
					>
						{node.children && (
							<Collection items={node.children}>{renderItem}</Collection>
						)}
					</TreeItem>
				);
			}}
		</Tree>
	);
};
