"use client";

import { useDragAndDrop, useListData } from "react-aria-components";
import { Badge } from "@/components/jk/badge";
import {
	Table,
	TableCell,
	TableColumn,
	TableColumns,
	TableDropIndicator,
	TableRow,
	TableRows,
} from "@/components/jk/table";

/**
 * Reordonner des lignes : une checklist de mise en production. La poignee
 * apparait seule quand `dragAndDropHooks` est fourni ; au clavier : poignee,
 * Entree, fleches, Entree.
 */
export const TableReorder = () => {
	const list = useListData({
		initialItems: [
			{
				id: "freeze",
				task: "Freeze the release branch",
				owner: "Léo",
				env: "Git",
			},
			{
				id: "migrate",
				task: "Run database migrations",
				owner: "Kenji",
				env: "Prod",
			},
			{ id: "deploy", task: "Deploy the API", owner: "Kenji", env: "Prod" },
			{ id: "smoke", task: "Smoke-test checkout", owner: "Amara", env: "Prod" },
			{
				id: "announce",
				task: "Publish the changelog",
				owner: "Maya",
				env: "Web",
			},
		],
	});

	const { dragAndDropHooks } = useDragAndDrop({
		getItems: (_keys, items: typeof list.items) =>
			items.map((item) => ({ "text/plain": item.task })),
		onReorder(e) {
			if (e.target.dropPosition === "before")
				list.moveBefore(e.target.key, e.keys);
			else if (e.target.dropPosition === "after")
				list.moveAfter(e.target.key, e.keys);
		},
		renderDropIndicator: (target) => <TableDropIndicator target={target} />,
	});

	return (
		<Table aria-label="Release checklist" dragAndDropHooks={dragAndDropHooks}>
			<TableColumns>
				<TableColumn id="step" className="w-10">
					#
				</TableColumn>
				<TableColumn id="task" isRowHeader>
					Task
				</TableColumn>
				<TableColumn id="owner">Owner</TableColumn>
				<TableColumn id="env">Target</TableColumn>
			</TableColumns>
			<TableRows items={list.items}>
				{(item) => (
					<TableRow id={item.id}>
						<TableCell className="tabular-nums text-muted-foreground">
							{list.items.findIndex((i) => i.id === item.id) + 1}
						</TableCell>
						<TableCell className="font-medium text-title-foreground">
							{item.task}
						</TableCell>
						<TableCell>{item.owner}</TableCell>
						<TableCell>
							<Badge variant="outline">{item.env}</Badge>
						</TableCell>
					</TableRow>
				)}
			</TableRows>
		</Table>
	);
};
