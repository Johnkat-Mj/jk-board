"use client";

import { useState } from "react";
import { Input } from "@/components/jk/input";
import { Switch } from "@/components/jk/switch";
import {
	Table,
	TableCell,
	TableColumn,
	TableColumns,
	TableFooter,
	TableRow,
	TableRows,
} from "@/components/jk/table";

const initial = [
	{ id: "tee", name: "Organic tee", price: 24, stock: 120, active: true },
	{ id: "hoodie", name: "Zip hoodie", price: 59, stock: 34, active: true },
	{ id: "cap", name: "Dad cap", price: 19, stock: 0, active: false },
	{ id: "tote", name: "Canvas tote", price: 15, stock: 210, active: true },
];

/**
 * Edition en ligne : `keyboardNavigationBehavior="tab"` fait passer Tab d'un
 * champ a l'autre, et les fleches restent au champ (pas a la grille). Le
 * pied recalcule la valeur du stock.
 */
export const TableEditable = () => {
	const [rows, setRows] = useState(initial);
	const update = (id: string, patch: Partial<(typeof initial)[number]>) =>
		setRows((list) => list.map((r) => (r.id === id ? { ...r, ...patch } : r)));
	const value = rows.reduce(
		(s, r) => s + (r.active ? r.price * r.stock : 0),
		0,
	);

	return (
		<Table aria-label="Inventory" keyboardNavigationBehavior="tab">
			<TableColumns>
				<TableColumn id="name" isRowHeader>
					Product
				</TableColumn>
				<TableColumn id="price" className="w-32">
					Price ($)
				</TableColumn>
				<TableColumn id="stock" className="w-32">
					Stock
				</TableColumn>
				<TableColumn id="active">On sale</TableColumn>
			</TableColumns>
			<TableRows items={rows}>
				{(r) => (
					<TableRow id={r.id}>
						<TableCell className="font-medium text-title-foreground">
							{r.name}
						</TableCell>
						<TableCell>
							<Input
								aria-label={`${r.name} price`}
								size="sm"
								inputMode="decimal"
								value={String(r.price)}
								onChange={(e) =>
									update(r.id, { price: Number(e.target.value) || 0 })
								}
								className="tabular-nums"
							/>
						</TableCell>
						<TableCell>
							<Input
								aria-label={`${r.name} stock`}
								size="sm"
								inputMode="numeric"
								value={String(r.stock)}
								onChange={(e) =>
									update(r.id, { stock: Number(e.target.value) || 0 })
								}
								className="tabular-nums"
							/>
						</TableCell>
						<TableCell>
							<Switch
								aria-label={`${r.name} on sale`}
								isSelected={r.active}
								onChange={(active) => update(r.id, { active })}
							/>
						</TableCell>
					</TableRow>
				)}
			</TableRows>
			<TableFooter>
				<TableRow id="value">
					<TableCell colSpan={3}>Stock value on sale</TableCell>
					<TableCell className="tabular-nums">
						{value.toLocaleString("en-US", {
							style: "currency",
							currency: "USD",
						})}
					</TableCell>
				</TableRow>
			</TableFooter>
		</Table>
	);
};
