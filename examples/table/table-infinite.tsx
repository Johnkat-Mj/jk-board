"use client";

import { Collection, useAsyncList } from "react-aria-components";
import { Loader } from "@/components/jk/loader";
import {
	Table,
	TableCell,
	TableColumn,
	TableColumns,
	TableLoadMore,
	TableRow,
	TableRows,
} from "@/components/jk/table";

type Order = { id: string; customer: string; items: number; total: number };

const names = [
	"Ada",
	"Grace",
	"Alan",
	"Katherine",
	"Linus",
	"Margaret",
	"Tim",
	"Barbara",
	"Ken",
	"Radia",
];

/** Une fausse API paginee : 20 commandes par page, 5 pages. */
const fetchPage = async (
	page: number,
	signal: AbortSignal,
): Promise<{ items: Order[]; next?: number }> => {
	await new Promise((resolve, reject) => {
		const t = setTimeout(resolve, 700);
		signal.addEventListener("abort", () => {
			clearTimeout(t);
			reject(new DOMException("Aborted", "AbortError"));
		});
	});
	const items = Array.from({ length: 20 }, (_, i) => {
		const n = page * 20 + i + 1;
		return {
			id: `#${(10_000 + n).toString()}`,
			customer: `${names[n % names.length]} ${String.fromCharCode(65 + (n % 26))}.`,
			items: (n % 5) + 1,
			total: ((n * 37) % 400) + 19.9,
		};
	});
	return { items, next: page < 4 ? page + 1 : undefined };
};

const money = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
});

/**
 * Defilement infini dans une zone a hauteur fixe : en-tete collant, premier
 * chargement dans l'etat vide, puis TableLoadMore en derniere ligne charge la
 * page suivante quand elle devient visible.
 */
export const TableInfinite = () => {
	const list = useAsyncList<Order, number>({
		async load({ signal, cursor }) {
			const { items, next } = await fetchPage(cursor ?? 0, signal);
			return { items, cursor: next };
		},
	});

	return (
		<div className="h-80 w-full overflow-auto rounded-(--radius-lg) border border-border">
			<Table
				aria-label="Orders"
				className="border-separate border-spacing-0"
				noDivider
			>
				<TableColumns className="sticky top-0 z-10 bg-background shadow-[0_1px_0_var(--table-border-color)]">
					<TableColumn id="id" isRowHeader>
						Order
					</TableColumn>
					<TableColumn id="customer">Customer</TableColumn>
					<TableColumn id="items" align="right">
						Items
					</TableColumn>
					<TableColumn id="total" align="right">
						Total
					</TableColumn>
				</TableColumns>
				<TableRows
					renderEmptyState={() => (
						<div className="flex h-60 items-center justify-center">
							<Loader className="size-6" aria-label="Loading orders" />
						</div>
					)}
				>
					<Collection items={list.items}>
						{(o) => (
							<TableRow
								id={o.id}
								className="*:border-b *:border-(--table-border-color)"
							>
								<TableCell className="font-mono text-xs">{o.id}</TableCell>
								<TableCell>{o.customer}</TableCell>
								<TableCell align="right" className="tabular-nums">
									{o.items}
								</TableCell>
								<TableCell align="right" className="tabular-nums">
									{money.format(o.total)}
								</TableCell>
							</TableRow>
						)}
					</Collection>
					<TableLoadMore
						onLoadMore={list.loadMore}
						isLoading={list.loadingState === "loadingMore"}
					/>
				</TableRows>
			</Table>
		</div>
	);
};
