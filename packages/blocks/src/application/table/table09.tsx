import { Avatar } from "@/components/jk/avatar";
import { Badge } from "@/components/jk/badge";
import { Button } from "@/components/jk/button";
import { Card } from "@/components/jk/card";
import { Icon } from "@/components/jk/icon";

const invoices = [
	{
		id: "#INV-001",
		client: "Acme Corp",
		amount: "$2,400",
		status: "paid",
		due: "Jan 15, 2026",
		initials: "AC",
	},
	{
		id: "#INV-002",
		client: "Globex Inc",
		amount: "$5,800",
		status: "pending",
		due: "Feb 01, 2026",
		initials: "GI",
	},
	{
		id: "#INV-003",
		client: "Initech",
		amount: "$1,200",
		status: "overdue",
		due: "Dec 20, 2025",
		initials: "IN",
	},
	{
		id: "#INV-004",
		client: "Umbrella Co",
		amount: "$3,650",
		status: "paid",
		due: "Jan 10, 2026",
		initials: "UC",
	},
	{
		id: "#INV-005",
		client: "Stark Ind",
		amount: "$9,200",
		status: "draft",
		due: "Feb 15, 2026",
		initials: "SI",
	},
] as const;

const statuses = {
	paid: { variant: "success", icon: "ph--check", label: "Paid" },
	pending: { variant: "warning", icon: "ph--clock", label: "Pending" },
	overdue: { variant: "destructive", icon: "ph--warning", label: "Overdue" },
	draft: { variant: "secondary", icon: "ph--file", label: "Draft" },
} as const;

const head =
	"py-3 px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground";

export const Table09 = () => {
	return (
		<div className="w-full max-w-7xl px-1 sm:px-4 mx-auto">
			<Card size="none" className="rounded-ui">
				<div className="p-4 flex items-center justify-between gap-4">
					<div>
						<h2 className="text-lg font-semibold text-foreground">Invoices</h2>
						<p className="text-sm text-muted-foreground">
							{invoices.length} total invoices
						</p>
					</div>
					<div className="flex items-center gap-2">
						<Button variant="outline" size="sm">
							<Icon name="ph--download" className="size-4 mr-1.5" />
							Export
						</Button>
						<Button size="sm">
							<Icon name="ph--plus" className="size-4 mr-1.5" />
							New invoice
						</Button>
					</div>
				</div>

				<div className="overflow-x-auto">
					<table className="w-full text-left">
						<thead>
							<tr className="border-t border-border bg-card">
								<th className={head}>Invoice</th>
								<th className={head}>Client</th>
								<th className={head}>Amount</th>
								<th className={head}>Status</th>
								<th className={head}>Due Date</th>
								<th className="py-3 px-4 w-10">
									<span className="sr-only">Actions</span>
								</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-border">
							{invoices.map((invoice) => {
								const status = statuses[invoice.status];
								return (
									<tr
										key={invoice.id}
										className="hover:bg-muted/30 transition-colors"
									>
										<td className="py-3 px-4 text-sm font-medium text-primary">
											{invoice.id}
										</td>
										<td className="py-3 px-4">
											<div className="flex items-center gap-3">
												<Avatar
													className="bg-foreground text-background"
													size="sm"
													text={invoice.initials}
												/>
												<span className="text-sm font-medium text-foreground">
													{invoice.client}
												</span>
											</div>
										</td>
										<td className="py-3 px-4 text-sm font-semibold text-foreground">
											{invoice.amount}
										</td>
										<td className="py-3 px-4">
											<Badge
												variant={status.variant}
												className="inline-flex items-center gap-1.5"
											>
												<Icon name={status.icon} className="size-3" />
												{status.label}
											</Badge>
										</td>
										<td className="py-3 px-4 text-sm text-muted-foreground">
											{invoice.due}
										</td>
										<td className="py-3 px-4">
											<Button
												size="icon-xs"
												variant="ghost"
												aria-label="Invoice actions"
											>
												<Icon
													name="ph--dots-three-vertical"
													className="size-4"
												/>
											</Button>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
				<div className="p-4 flex items-center justify-between border-t border-border">
					<p className="text-sm text-muted-foreground">
						Showing 1 to {invoices.length} of {invoices.length} invoices
					</p>
					<div className="flex items-center gap-2">
						<Button
							size="icon-sm"
							variant="ghost"
							aria-label="Previous"
							className="border border-input"
							isDisabled
						>
							<Icon name="ph--caret-left" className="size-3.5" />
						</Button>
						<Button
							size="icon-sm"
							variant="ghost"
							aria-label="Next"
							className="border border-input"
						>
							<Icon name="ph--caret-right" className="size-3.5" />
						</Button>
					</div>
				</div>
			</Card>
		</div>
	);
};
