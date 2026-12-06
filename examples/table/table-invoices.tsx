"use client";

import { useMemo, useState } from "react";
import type { SortDescriptor } from "react-aria-components";
import { Badge } from "@/components/jk/badge";
import {
	Table,
	TableCell,
	TableColumn,
	TableColumns,
	TableFooter,
	TableRow,
	TableRows,
} from "@/components/jk/table";

const invoices = [
	{
		id: "INV-1042",
		client: "Northwind",
		issued: "2026-04-02",
		amount: 4200,
		status: "Paid",
	},
	{
		id: "INV-1043",
		client: "Globex",
		issued: "2026-04-05",
		amount: 1890.5,
		status: "Pending",
	},
	{
		id: "INV-1044",
		client: "Initech",
		issued: "2026-04-11",
		amount: 12500,
		status: "Overdue",
	},
	{
		id: "INV-1045",
		client: "Umbrella",
		issued: "2026-04-18",
		amount: 760,
		status: "Paid",
	},
	{
		id: "INV-1046",
		client: "Hooli",
		issued: "2026-04-21",
		amount: 3340,
		status: "Pending",
	},
] as const;

const money = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
});
const date = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric",
});
const variant = {
	Paid: "success",
	Pending: "warning",
	Overdue: "destructive",
} as const;

/**
 * Factures : montants alignes a droite en chiffres tabulaires, tri, et un
 * TableFooter pour le total. Chaque ligne est un lien (`href`) : Entree ou
 * clic l'ouvre.
 */
export const TableInvoices = () => {
	const [sort, setSort] = useState<SortDescriptor>({
		column: "issued",
		direction: "descending",
	});
	const rows = useMemo(() => {
		const k = sort.column as "client" | "issued" | "amount";
		return [...invoices].sort((a, b) => {
			const c =
				k === "amount"
					? a.amount - b.amount
					: String(a[k]).localeCompare(String(b[k]));
			return sort.direction === "descending" ? -c : c;
		});
	}, [sort]);
	const total = invoices.reduce((s, i) => s + i.amount, 0);
	const due = invoices
		.filter((i) => i.status !== "Paid")
		.reduce((s, i) => s + i.amount, 0);

	return (
		<Table
			aria-label="Invoices"
			sortDescriptor={sort}
			onSortChange={setSort}
			hoverable
		>
			<TableColumns>
				<TableColumn id="id" isRowHeader>
					Invoice
				</TableColumn>
				<TableColumn id="client" allowsSorting>
					Client
				</TableColumn>
				<TableColumn id="issued" allowsSorting>
					Issued
				</TableColumn>
				<TableColumn id="status">Status</TableColumn>
				<TableColumn id="amount" allowsSorting align="right">
					Amount
				</TableColumn>
			</TableColumns>
			<TableRows items={rows}>
				{(i) => (
					<TableRow id={i.id} href={`#${i.id}`}>
						<TableCell className="font-mono text-xs">{i.id}</TableCell>
						<TableCell className="font-medium text-title-foreground">
							{i.client}
						</TableCell>
						<TableCell className="whitespace-nowrap text-muted-foreground">
							{date.format(new Date(i.issued))}
						</TableCell>
						<TableCell>
							<Badge variant={variant[i.status]}>{i.status}</Badge>
						</TableCell>
						<TableCell align="right" className="tabular-nums">
							{money.format(i.amount)}
						</TableCell>
					</TableRow>
				)}
			</TableRows>
			<TableFooter>
				<TableRow id="due">
					<TableCell colSpan={4}>Outstanding</TableCell>
					<TableCell align="right" className="tabular-nums text-warning-text">
						{money.format(due)}
					</TableCell>
				</TableRow>
				<TableRow id="total">
					<TableCell colSpan={4}>Total</TableCell>
					<TableCell align="right" className="tabular-nums">
						{money.format(total)}
					</TableCell>
				</TableRow>
			</TableFooter>
		</Table>
	);
};
