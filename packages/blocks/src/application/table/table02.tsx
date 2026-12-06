import { useState } from "react";
import { Button } from "@/components/jk/button";
import { Icon } from "@/components/jk/icon";
import { cx } from "@/lib/utils";

const currency = "$";

type Order = {
	id: string;
	customer: string;
	date: string;
	status: "processing" | "shipped" | "delivered" | "refunded";
	total: number;
	items: [string, number, number][];
	address: string;
};

const orders: Order[] = [
	{
		id: "#4821",
		customer: "Northwind Traders",
		date: "Oct 30",
		status: "shipped",
		total: 482.5,
		items: [
			["Studio desk lamp", 2, 89],
			["Cable organiser", 4, 12.5],
			["Desk mat, large", 1, 254.5],
		],
		address: "12 Rue de Rivoli, Paris",
	},
	{
		id: "#4820",
		customer: "Globex",
		date: "Oct 30",
		status: "processing",
		total: 129,
		items: [["Ergonomic chair cushion", 1, 129]],
		address: "88 Kantstraße, Berlin",
	},
	{
		id: "#4819",
		customer: "Hooli",
		date: "Oct 29",
		status: "delivered",
		total: 1240,
		items: [
			["Standing desk frame", 2, 520],
			["Monitor arm", 1, 200],
		],
		address: "1 Hacker Way, Menlo Park",
	},
	{
		id: "#4818",
		customer: "Initech",
		date: "Oct 28",
		status: "refunded",
		total: 76,
		items: [["Wireless keyboard", 1, 76]],
		address: "4120 Freidrich Lane, Austin",
	},
	{
		id: "#4817",
		customer: "Umbrella Group",
		date: "Oct 28",
		status: "delivered",
		total: 318,
		items: [
			["Desk lamp", 3, 89],
			["Notebook set", 3, 17],
		],
		address: "7 Raccoon Street, London",
	},
];

const labels = {
	processing: "Processing",
	shipped: "Shipped",
	delivered: "Delivered",
	refunded: "Refunded",
};

const dot = {
	processing: "bg-primary",
	shipped: "bg-title-foreground",
	delivered: "ring-[1.5px] ring-title-foreground ring-inset",
	refunded: "ring-1 ring-muted-foreground ring-inset",
};

const money = (value: number) =>
	`${currency}${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const Table02 = () => {
	const [open, setOpen] = useState<string | null>(null);
	const toggle = (id: string) => setOpen(open === id ? null : id);

	return (
		<section className="flex flex-col overflow-hidden rounded-card bg-background ring-1 ring-border">
			<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
				<div className="flex flex-col">
					<h2 className="text-sm font-medium text-title-foreground">
						Recent orders
					</h2>
					<span className="text-xs text-muted-foreground">
						Open a row to see what is in it.
					</span>
				</div>
				<Button size="sm" variant="outline" className="gap-1.5">
					<Icon name="ph--export" size="xs" />
					Export
				</Button>
			</div>

			<div className="overflow-x-auto">
				<table className="w-full min-w-[640px] text-xs">
					<thead>
						<tr className="border-b border-border text-left font-mono text-[11px] tracking-[.06em] text-muted-foreground uppercase">
							<th className="w-10 py-2.5 ps-4">
								<span className="sr-only">Expand</span>
							</th>
							<th className="px-3 py-2.5 font-medium">Order</th>
							<th className="px-3 py-2.5 font-medium">Customer</th>
							<th className="px-3 py-2.5 font-medium">Date</th>
							<th className="px-3 py-2.5 font-medium">Status</th>
							<th className="py-2.5 ps-3 pe-4 text-end font-medium">Total</th>
						</tr>
					</thead>
					{orders.map((order) => {
						const isOpen = open === order.id;
						const settled =
							order.status === "delivered" || order.status === "refunded";
						return (
							<tbody
								key={order.id}
								className="border-b border-border last:border-b-0"
							>
								<tr
									className="cursor-pointer transition-colors hover:bg-muted/40"
									onClick={() => toggle(order.id)}
								>
									<td className="py-2.5 ps-4">
										<button
											type="button"
											className="flex cursor-pointer text-muted-foreground"
											aria-expanded={isOpen}
											aria-label={`Toggle order ${order.id}`}
											onClick={(event) => {
												event.stopPropagation();
												toggle(order.id);
											}}
										>
											<Icon
												name="ph--caret-right"
												size="xs"
												className={cx(
													"transition-transform",
													isOpen && "rotate-90",
												)}
											/>
										</button>
									</td>
									<td className="px-3 py-2.5 font-mono text-title-foreground">
										{order.id}
									</td>
									<td className="px-3 py-2.5 font-medium text-title-foreground">
										{order.customer}
									</td>
									<td className="px-3 py-2.5 font-mono text-muted-foreground">
										{order.date}
									</td>
									<td className="px-3 py-2.5">
										<span
											className={cx(
												"inline-flex items-center gap-1.5 whitespace-nowrap",
												settled ? "text-muted-foreground" : "text-foreground",
											)}
										>
											<span
												aria-hidden="true"
												className={cx(
													"size-1.5 rounded-full",
													dot[order.status],
												)}
											/>
											{labels[order.status]}
										</span>
									</td>
									<td className="py-2.5 ps-3 pe-4 text-end font-medium text-title-foreground tabular-nums">
										{money(order.total)}
									</td>
								</tr>
								{isOpen && (
									<tr>
										<td />
										<td colSpan={5} className="pb-4 pe-4">
											<div className="grid gap-4 rounded-ui bg-muted/50 p-3.5 sm:grid-cols-[minmax(0,1fr)_14rem]">
												<ul className="flex flex-col divide-y divide-border">
													{order.items.map(([name, qty, price]) => (
														<li
															key={name}
															className="flex items-center justify-between gap-3 py-1.5 first:pt-0 last:pb-0"
														>
															<span className="text-foreground">
																{name}{" "}
																<span className="text-muted-foreground">
																	× {qty}
																</span>
															</span>
															<span className="tabular-nums text-title-foreground">
																{money(qty * price)}
															</span>
														</li>
													))}
												</ul>
												<div className="flex flex-col gap-3">
													<div className="flex flex-col gap-0.5">
														<span className="font-mono text-[11px] tracking-[.06em] text-muted-foreground uppercase">
															Ship to
														</span>
														<span className="text-foreground">
															{order.address}
														</span>
													</div>
													<div className="flex gap-2">
														<Button size="xs" className="gap-1.5">
															<Icon name="ph--printer" size="xs" />
															Invoice
														</Button>
														<Button size="xs" variant="outline">
															Refund
														</Button>
													</div>
												</div>
											</div>
										</td>
									</tr>
								)}
							</tbody>
						);
					})}
				</table>
			</div>
		</section>
	);
};
