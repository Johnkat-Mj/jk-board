"use client";

import {
	type DragAndDropOptions,
	isTextDropItem,
	type Key,
	useDragAndDrop,
	useListData,
} from "react-aria-components";
import { Badge } from "@/components/jk/badge";
import {
	GridList,
	GridListDropIndicator,
	GridListItem,
} from "@/components/jk/grid-list";

type Task = { id: string; title: string; tag: "Design" | "Bug" | "Docs" };

const DRAG_TYPE = "application/x-jk-task";

const tagVariant = {
	Design: "info",
	Bug: "warning",
	Docs: "secondary",
} as const;

/**
 * Une colonne de tableau : on reordonne dedans, on deplace vers l'autre
 * colonne (entre deux cartes ou dans le vide), a la souris ou au clavier
 * (poignee, Entree, fleches, Entree). Le type de glisser maison
 * empeche d'y deposer autre chose qu'une tache.
 */
function Column({
	title,
	initialItems,
}: {
	title: string;
	initialItems: Task[];
}) {
	const list = useListData({ initialItems });

	const parse = async (
		items: Parameters<
			NonNullable<DragAndDropOptions["onRootDrop"]>
		>[0]["items"],
	) =>
		Promise.all(
			items
				.filter(isTextDropItem)
				.map(async (item) => JSON.parse(await item.getText(DRAG_TYPE)) as Task),
		);

	const { dragAndDropHooks } = useDragAndDrop({
		getItems: (_keys, items: Task[]) =>
			items.map((item) => ({
				[DRAG_TYPE]: JSON.stringify(item),
				"text/plain": item.title,
			})),
		acceptedDragTypes: [DRAG_TYPE],
		getDropOperation: () => "move",
		async onInsert(e) {
			const tasks = await parse(e.items);
			if (e.target.dropPosition === "before") {
				list.insertBefore(e.target.key, ...tasks);
			} else {
				list.insertAfter(e.target.key, ...tasks);
			}
		},
		async onRootDrop(e) {
			list.append(...(await parse(e.items)));
		},
		onReorder(e) {
			if (e.target.dropPosition === "before") {
				list.moveBefore(e.target.key, e.keys);
			} else if (e.target.dropPosition === "after") {
				list.moveAfter(e.target.key, e.keys);
			}
		},
		onDragEnd(e) {
			if (e.dropOperation === "move" && !e.isInternal) {
				list.remove(...(e.keys as Set<Key>));
			}
		},
		renderDropIndicator: (target) => <GridListDropIndicator target={target} />,
	});

	return (
		<section className="flex min-w-0 flex-1 flex-col gap-2 rounded-(--radius-lg) bg-muted/50 p-2">
			<header className="flex items-center justify-between px-1">
				<h3 className="text-sm font-semibold text-title-foreground">{title}</h3>
				<span className="text-xs tabular-nums text-muted-foreground">
					{list.items.length}
				</span>
			</header>
			<GridList
				aria-label={title}
				items={list.items}
				dragAndDropHooks={dragAndDropHooks}
				renderEmptyState={() => "Drop tasks here"}
				className="min-h-40 gap-1.5 border-0 bg-transparent"
			>
				{(task) => (
					<GridListItem
						textValue={task.title}
						className="items-start rounded-(--radius-ui) border-0 bg-background shadow-xs ring-1 ring-border"
					>
						<span className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
							<span className="line-clamp-2 text-title-foreground">
								{task.title}
							</span>
							<Badge variant={tagVariant[task.tag]}>{task.tag}</Badge>
						</span>
					</GridListItem>
				)}
			</GridList>
		</section>
	);
}

export const GridListKanban = () => {
	return (
		<div className="flex w-full max-w-3xl flex-col gap-3 md:flex-row">
			<Column
				title="To do"
				initialItems={[
					{ id: "t1", title: "Empty states for search", tag: "Design" },
					{ id: "t2", title: "Date picker overflows on iOS", tag: "Bug" },
					{ id: "t3", title: "Document the Tree component", tag: "Docs" },
				]}
			/>
			<Column
				title="In progress"
				initialItems={[
					{ id: "t4", title: "Color picker presets", tag: "Design" },
				]}
			/>
			<Column title="Done" initialItems={[]} />
		</div>
	);
};
