"use client";

import { useDragAndDrop, useListData } from "react-aria-components";
import {
	GridList,
	GridListDescription,
	GridListDropIndicator,
	GridListItem,
} from "@/components/jk/grid-list";

/**
 * Reordonner a la souris, au doigt ou au clavier (poignee, Entree, fleches,
 * Entree). La poignee annonce l'operation aux lecteurs d'ecran.
 */
export const GridListReorder = () => {
	const list = useListData({
		initialItems: [
			{ id: 1, title: "Write the release notes", due: "Today" },
			{ id: 2, title: "Review the pricing page", due: "Tomorrow" },
			{ id: 3, title: "Fix the onboarding email", due: "Friday" },
			{ id: 4, title: "Plan the Q4 roadmap", due: "Next week" },
		],
	});

	const { dragAndDropHooks } = useDragAndDrop({
		getItems: (_keys, items: typeof list.items) =>
			items.map((item) => ({ "text/plain": item.title })),
		onReorder(e) {
			if (e.target.dropPosition === "before") {
				list.moveBefore(e.target.key, e.keys);
			} else if (e.target.dropPosition === "after") {
				list.moveAfter(e.target.key, e.keys);
			}
		},
		renderDropIndicator: (target) => <GridListDropIndicator target={target} />,
	});

	return (
		<GridList
			aria-label="Priorities"
			items={list.items}
			selectionMode="multiple"
			dragAndDropHooks={dragAndDropHooks}
			className="max-w-sm"
		>
			{(item) => (
				<GridListItem textValue={item.title}>
					<span className="min-w-0 flex-1">
						<span className="block truncate text-title-foreground">
							{item.title}
						</span>
						<GridListDescription>{item.due}</GridListDescription>
					</span>
				</GridListItem>
			)}
		</GridList>
	);
};
