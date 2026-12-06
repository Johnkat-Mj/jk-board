"use client";

import {
	type DragAndDropOptions,
	isTextDropItem,
	type Key,
	useDragAndDrop,
	useListData,
} from "react-aria-components";
import {
	ListBox,
	ListBoxDescription,
	ListBoxDropIndicator,
	ListBoxItem,
	ListBoxLabel,
} from "@/components/jk/list-box";

type Permission = { id: string; name: string; scope: string };

const DRAG_TYPE = "application/x-jk-permission";

type DropItems = Parameters<
	NonNullable<DragAndDropOptions["onRootDrop"]>
>[0]["items"];

const parse = (items: DropItems) =>
	Promise.all(
		items
			.filter(isTextDropItem)
			.map(
				async (item) => JSON.parse(await item.getText(DRAG_TYPE)) as Permission,
			),
	);

function PermissionList({
	label,
	initialItems,
	empty,
}: {
	label: string;
	initialItems: Permission[];
	empty: string;
}) {
	const list = useListData({ initialItems });

	const { dragAndDropHooks } = useDragAndDrop({
		getItems: (_keys, items: Permission[]) =>
			items.map((item) => ({
				[DRAG_TYPE]: JSON.stringify(item),
				"text/plain": item.name,
			})),
		acceptedDragTypes: [DRAG_TYPE],
		getDropOperation: () => "move",
		async onInsert(e) {
			const items = await parse(e.items);
			if (e.target.dropPosition === "before") {
				list.insertBefore(e.target.key, ...items);
			} else {
				list.insertAfter(e.target.key, ...items);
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
		renderDropIndicator: (target) => <ListBoxDropIndicator target={target} />,
	});

	return (
		<div className="flex min-w-0 flex-1 flex-col gap-2">
			<p className="flex items-center justify-between text-sm font-medium text-title-foreground">
				{label}
				<span className="text-xs tabular-nums text-muted-foreground">
					{list.items.length}
				</span>
			</p>
			<ListBox
				aria-label={label}
				items={list.items}
				selectionMode="multiple"
				dragAndDropHooks={dragAndDropHooks}
				renderEmptyState={() => empty}
				className="min-h-48 min-w-0"
			>
				{(item) => (
					<ListBoxItem textValue={item.name}>
						<span className="flex min-w-0 flex-col">
							<ListBoxLabel>{item.name}</ListBoxLabel>
							<ListBoxDescription className="font-mono">
								{item.scope}
							</ListBoxDescription>
						</span>
					</ListBoxItem>
				)}
			</ListBox>
		</div>
	);
}

/**
 * Composition : attribuer des permissions en les glissant d'une liste a
 * l'autre, plusieurs a la fois. Le type de glisser maison isole ces listes du
 * reste de la page.
 */
export const ListBoxTransfer = () => {
	return (
		<div className="flex w-full max-w-xl flex-col gap-4 sm:flex-row">
			<PermissionList
				label="Available"
				empty="Everything is granted"
				initialItems={[
					{ id: "read", name: "Read projects", scope: "projects:read" },
					{ id: "write", name: "Edit projects", scope: "projects:write" },
					{ id: "billing", name: "Manage billing", scope: "billing:admin" },
					{ id: "members", name: "Invite members", scope: "members:invite" },
				]}
			/>
			<PermissionList
				label="Granted to Editors"
				empty="Drag permissions here"
				initialItems={[
					{ id: "comment", name: "Comment", scope: "comments:write" },
				]}
			/>
		</div>
	);
};
