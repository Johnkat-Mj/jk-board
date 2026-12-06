import { Avatar } from "../jk/avatar";
import { Badge } from "../jk/badge";
import { Button } from "../jk/button";
import { Card } from "../jk/card";
import { type OrderStatus, recentOrders } from "../data/dashboard-data";

const statusVariant: Record<
	OrderStatus,
	"success" | "info" | "warning" | "destructive"
> = {
	delivered: "success",
	shipped: "info",
	processing: "warning",
	cancelled: "destructive",
};

const initials = (name: string) =>
	name
		.split(" ")
		.map((n) => n[0])
		.join("")
		.slice(0, 2)
		.toUpperCase();

const money = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
});

const columns = [
	{ label: "Order", className: "" },
	{ label: "Customer", className: "" },
	{ label: "Product", className: "hidden md:table-cell" },
	{ label: "Amount", className: "text-right" },
	{ label: "Status", className: "" },
];

export const RecentOrders = () => (
	<Card size="none">
		<div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 pb-4">
			<div>
				<h2 className="text-sm font-semibold text-title-foreground">
					Recent orders
				</h2>
				<p className="mt-1 text-xs text-muted-foreground">
					Latest 6 of <span className="tabular-nums">1,423</span> orders
				</p>
			</div>
			<div className="flex items-center gap-2">
				<Button variant="outline" size="xs">
					<span
						aria-hidden="true"
						className="iconify solar--filter-linear size-3.5"
					/>
					Filter
				</Button>
				<Button variant="secondary" size="xs">
					View all
				</Button>
			</div>
		</div>

		<div className="overflow-x-auto">
			<table className="w-full text-sm">
				<thead>
					<tr className="border-y border-border bg-muted/40">
						{columns.map((col) => (
							<th
								key={col.label}
								className={`px-5 py-2.5 text-left text-xs font-medium text-muted-foreground ${col.className}`}
							>
								{col.label}
							</th>
						))}
					</tr>
				</thead>
				<tbody className="divide-y divide-border">
					{recentOrders.map((order) => (
						<tr
							key={order.id}
							className="transition-colors duration-150 hover:bg-muted/40"
						>
							<td className="px-5 py-3.5">
								<span className="block font-mono text-xs font-medium text-title-foreground">
									{order.id}
								</span>
								<span className="mt-0.5 block text-xs text-muted-foreground">
									{order.date}
								</span>
							</td>
							<td className="px-5 py-3.5">
								<div className="flex items-center gap-3">
									<Avatar
										size="sm"
										text={initials(order.customer)}
										className="shrink-0 text-xs"
									/>
									<div className="min-w-0">
										<div className="truncate font-medium text-title-foreground">
											{order.customer}
										</div>
										<div className="truncate text-xs text-muted-foreground">
											{order.email}
										</div>
									</div>
								</div>
							</td>
							<td className="hidden px-5 py-3.5 text-foreground md:table-cell">
								{order.product}
							</td>
							<td className="whitespace-nowrap px-5 py-3.5 text-right font-semibold text-title-foreground tabular-nums">
								{money.format(order.amount)}
							</td>
							<td className="px-5 py-3.5">
								<Badge
									variant={statusVariant[order.status]}
									radius="full"
									className={
										order.status === "cancelled"
											? "bg-destructive/10 text-destructive-text capitalize"
											: "capitalize"
									}
								>
									<span
										aria-hidden="true"
										className="size-1.5 rounded-full bg-current"
									/>
									{order.status}
								</Badge>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>

		<div className="flex items-center justify-between border-t border-border px-5 py-3">
			<p className="text-xs text-muted-foreground">
				Page <span className="font-semibold text-foreground">1</span> of 238
			</p>
			<div className="flex items-center gap-1.5">
				<Button variant="outline" size="xs" aria-label="Previous page">
					<span
						aria-hidden="true"
						className="iconify solar--alt-arrow-left-linear size-3.5"
					/>
				</Button>
				<Button variant="outline" size="xs" aria-label="Next page">
					<span
						aria-hidden="true"
						className="iconify solar--alt-arrow-right-linear size-3.5"
					/>
				</Button>
			</div>
		</div>
	</Card>
);
