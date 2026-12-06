"use client";

import { useDragAndDrop, useListData } from "react-aria-components";
import {
	ListBox,
	ListBoxDescription,
	ListBoxDropIndicator,
	ListBoxItem,
	ListBoxLabel,
} from "@/components/jk/list-box";

/**
 * Classer des priorites. Au clavier : selectionner, Entree pour saisir,
 * fleches pour choisir la place, Entree pour deposer.
 */
export const ListBoxReorder = () => {
	const list = useListData({
		initialItems: [
			{ id: "speed", name: "Speed", hint: "Pages load in under a second" },
			{
				id: "a11y",
				name: "Accessibility",
				hint: "Keyboard and screen readers",
			},
			{
				id: "design",
				name: "Visual polish",
				hint: "Consistent spacing and type",
			},
			{ id: "docs", name: "Documentation", hint: "Every prop explained" },
		],
	});

	const { dragAndDropHooks } = useDragAndDrop({
		getItems: (_keys, items: typeof list.items) =>
			items.map((item) => ({ "text/plain": item.name })),
		onReorder(e) {
			if (e.target.dropPosition === "before") {
				list.moveBefore(e.target.key, e.keys);
			} else if (e.target.dropPosition === "after") {
				list.moveAfter(e.target.key, e.keys);
			}
		},
		renderDropIndicator: (target) => <ListBoxDropIndicator target={target} />,
	});

	return (
		<ListBox
			aria-label="What matters most"
			items={list.items}
			selectionMode="multiple"
			dragAndDropHooks={dragAndDropHooks}
			className="max-w-xs"
		>
			{(item) => (
				<ListBoxItem textValue={item.name}>
					<span
						aria-hidden="true"
						className="flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-[0.6875rem] font-semibold tabular-nums text-title-foreground"
					>
						{list.items.findIndex((i) => i.id === item.id) + 1}
					</span>
					<span className="flex min-w-0 flex-col">
						<ListBoxLabel>{item.name}</ListBoxLabel>
						<ListBoxDescription>{item.hint}</ListBoxDescription>
					</span>
				</ListBoxItem>
			)}
		</ListBox>
	);
};
