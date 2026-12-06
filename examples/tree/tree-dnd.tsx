"use client";

import { Collection, useDragAndDrop, useTreeData } from "react-aria-components";
import { Tree, TreeDropIndicator, TreeItem } from "@/components/jk/tree";

type Doc = { id: string; title: string; type: "folder" | "page" };

/**
 * Glisser pour reordonner, ou deposer SUR un dossier pour y ranger la page.
 * `shouldAcceptItemDrop` refuse le depot sur une page.
 */
export const TreeDnd = () => {
	const tree = useTreeData<Doc & { children?: Doc[] }>({
		initialItems: [
			{
				id: "guides",
				title: "Guides",
				type: "folder",
				children: [
					{ id: "install", title: "Installation", type: "page" },
					{ id: "theming", title: "Theming", type: "page" },
				],
			},
			{
				id: "components",
				title: "Components",
				type: "folder",
				children: [{ id: "tree", title: "Tree", type: "page" }],
			},
			{ id: "changelog", title: "Changelog", type: "page" },
			{ id: "roadmap", title: "Roadmap", type: "page" },
		],
	});

	const { dragAndDropHooks } = useDragAndDrop({
		getItems: (_keys, items: typeof tree.items) =>
			items.map((item) => ({ "text/plain": item.value.title })),
		shouldAcceptItemDrop: (target) =>
			tree.getItem(target.key)?.value.type === "folder",
		onMove(e) {
			if (e.target.dropPosition === "before") {
				tree.moveBefore(e.target.key, e.keys);
			} else if (e.target.dropPosition === "after") {
				tree.moveAfter(e.target.key, e.keys);
			} else {
				const target = tree.getItem(e.target.key);
				const start = target?.children?.length ?? 0;
				[...e.keys].forEach((key, i) => {
					tree.move(key, e.target.key, start + i);
				});
			}
		},
		renderDropIndicator: (target) => <TreeDropIndicator target={target} />,
	});

	return (
		<Tree
			aria-label="Documentation pages"
			items={tree.items}
			selectionMode="multiple"
			defaultExpandedKeys={["guides", "components"]}
			dragAndDropHooks={dragAndDropHooks}
			className="max-w-xs"
		>
			{function renderItem(node) {
				return (
					<TreeItem
						title={node.value.title}
						icon={({ isExpanded }) => (
							<span
								className={`iconify ${
									node.value.type === "folder"
										? isExpanded
											? "ph--folder-open"
											: "ph--folder"
										: "ph--file-text"
								}`}
							/>
						)}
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
