import { useEffect, useState } from "react";
import { Button } from "@/components/jk/button";
import { Checkbox } from "@/components/jk/checkbox";
import { Icon } from "@/components/jk/icon";
import { cx } from "@/lib/utils";

const currency = "€";

type Status = "overdue" | "viewed" | "sent" | "partial" | "paid" | "draft";

const invoices: {
	number: string;
	client: string;
	title: string;
	issued: string;
	due: string;
	status: Status;
	amount: number;
	balance: number;
}[] = [
	{
		number: "LDG-0418",
		client: "Northwind Traders",
		title: "Brand system — phase 2",
		issued: "Sep 02",
		due: "Oct 02",
		status: "overdue",
		amount: 6400,
		balance: 6400,
	},
	{
		number: "LDG-0421",
		client: "Globex",
		title: "Product design retainer · Sep",
		issued: "Sep 08",
		due: "Oct 08",
		status: "overdue",
		amount: 2240,
		balance: 2240,
	},
	{
		number: "LDG-0423",
		client: "Umbrella Group",
		title: "Partner portal UX audit",
		issued: "Sep 15",
		due: "Oct 15",
		status: "viewed",
		amount: 4800,
		balance: 4800,
	},
	{
		number: "LDG-0424",
		client: "Hooli",
		title: "Onboarding illustrations",
		issued: "Sep 18",
		due: "Oct 18",
		status: "sent",
		amount: 3150,
		balance: 3150,
	},
	{
		number: "LDG-0425",
		client: "Initech",
		title: "Design system workshop",
		issued: "Sep 22",
		due: "Oct 22",
		status: "partial",
		amount: 5600,
		balance: 2800,
	},
	{
		number: "LDG-0426",
		client: "Acme Corporation",
		title: "Website maintenance · Q4",
		issued: "Oct 01",
		due: "Oct 31",
		status: "sent",
		amount: 1800,
		balance: 1800,
	},
	{
		number: "LDG-0427",
		client: "Soylent Co.",
		title: "Packaging refresh",
		issued: "Oct 03",
		due: "Nov 02",
		status: "paid",
		amount: 7200,
		balance: 0,
	},
	{
		number: "LDG-0428",
		client: "Stark Logistics",
		title: "Field app prototype",
		issued: "Oct 06",
		due: "Nov 05",
		status: "draft",
		amount: 9800,
		balance: 9800,
	},
];

const labels: Record<Status, string> = {
	overdue: "Overdue",
	viewed: "Viewed",
	sent: "Sent",
	partial: "Partially paid",
	paid: "Paid",
	draft: "Draft",
};
const unpaid: Status[] = ["overdue", "viewed", "sent", "partial"];

const filters = [
	{ key: "all", label: "All" },
	{ key: "unpaid", label: "Unpaid" },
	{ key: "overdue", label: "Overdue" },
	{ key: "paid", label: "Paid" },
] as const;
type Filter = (typeof filters)[number]["key"];

const dot: Record<Status, string> = {
	overdue: "bg-primary",
	viewed: "bg-title-foreground",
	partial: "bg-title-foreground",
	sent: "bg-muted-foreground",
	paid: "ring-[1.5px] ring-title-foreground ring-inset",
	draft: "ring-1 ring-muted-foreground ring-inset",
};

const statusTone = (status: Status) =>
	status === "overdue"
		? "text-primary"
		: status === "paid" || status === "draft"
			? "text-muted-foreground"
			: "text-foreground";

const money = (value: number) => currency + value.toLocaleString("en-US");

export const Table04 = () => {
	const [filter, setFilter] = useState<Filter>("all");
	const [selected, setSelected] = useState<string[]>([]);
	const [done, setDone] = useState("");

	const visible = invoices.filter(
		(invoice) =>
			filter === "all" ||
			(filter === "unpaid"
				? unpaid.includes(invoice.status)
				: invoice.status === filter),
	);
	const allChecked =
		visible.length > 0 &&
		visible.every((invoice) => selected.includes(invoice.number));

	useEffect(() => {
		if (!done) return;
		const timer = setTimeout(() => setDone(""), 2400);
		return () => clearTimeout(timer);
	}, [done]);

	const act = (message: string) => {
		setDone(message.replace(":count", String(selected.length)));
		setSelected([]);
	};

	return (
		<section className="flex flex-col overflow-hidden rounded-card bg-background ring-1 ring-border">
			<div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
				<h2 className="text-sm font-medium text-title-foreground">Invoices</h2>
				<div
					role="tablist"
					aria-label="Status"
					className="flex gap-0.5 rounded-ui bg-muted p-0.5"
				>
					{filters.map((item) => (
						<button
							key={item.key}
							type="button"
							role="tab"
							onClick={() => {
								setFilter(item.key);
								setSelected([]);
							}}
							aria-selected={filter === item.key}
							className="cursor-pointer rounded-[calc(var(--radius-ui)-2px)] px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-title-foreground aria-selected:bg-background aria-selected:text-title-foreground aria-selected:shadow-xs"
						>
							{item.label}
						</button>
					))}
				</div>
				{done && (
					<output className="ms-auto text-xs text-muted-foreground">
						{done}
					</output>
				)}
				{selected.length > 0 && (
					<div className="ms-auto flex items-center gap-2">
						<span className="text-xs text-muted-foreground">
							{selected.length} selected
						</span>
						<Button
							size="xs"
							variant="outline"
							className="gap-1.5"
							onPress={() => act(":count reminders sent")}
						>
							<Icon name="ph--paper-plane-tilt" size="xs" />
							Remind
						</Button>
						<Button
							size="xs"
							className="gap-1.5"
							onPress={() => act(":count invoices marked as paid")}
						>
							<Icon name="ph--check" size="xs" />
							Mark as paid
						</Button>
					</div>
				)}
			</div>

			<div className="overflow-x-auto">
				<table className="w-full min-w-[760px] text-xs">
					<thead>
						<tr className="border-b border-border text-left font-mono text-[11px] tracking-[.06em] text-muted-foreground uppercase">
							<th className="w-10 py-2.5 ps-4">
								<Checkbox
									aria-label="Select all"
									isSelected={allChecked}
									onChange={() =>
										setSelected(
											allChecked
												? []
												: visible.map((invoice) => invoice.number),
										)
									}
								/>
							</th>
							<th className="px-3 py-2.5 font-medium">Invoice</th>
							<th className="px-3 py-2.5 font-medium">Client</th>
							<th className="px-3 py-2.5 font-medium">Issued</th>
							<th className="px-3 py-2.5 font-medium">Due</th>
							<th className="px-3 py-2.5 font-medium">Status</th>
							<th className="px-3 py-2.5 text-end font-medium">Amount</th>
							<th className="py-2.5 ps-3 pe-4 text-end font-medium">Balance</th>
						</tr>
					</thead>
					<tbody>
						{visible.map((invoice) => (
							<tr
								key={invoice.number}
								className={cx(
									"border-b border-border transition-colors last:border-b-0 hover:bg-muted/40",
									selected.includes(invoice.number) && "bg-muted/70",
								)}
							>
								<td className="py-2.5 ps-4">
									<Checkbox
										aria-label={`Select ${invoice.number}`}
										isSelected={selected.includes(invoice.number)}
										onChange={(on) =>
											setSelected(
												on
													? [...selected, invoice.number]
													: selected.filter((item) => item !== invoice.number),
											)
										}
									/>
								</td>
								<td className="px-3 py-2.5 font-mono text-title-foreground">
									{invoice.number}
								</td>
								<td className="px-3 py-2.5">
									<span className="flex flex-col">
										<span className="font-medium text-title-foreground">
											{invoice.client}
										</span>
										<span className="truncate text-muted-foreground">
											{invoice.title}
										</span>
									</span>
								</td>
								<td className="px-3 py-2.5 font-mono text-muted-foreground">
									{invoice.issued}
								</td>
								<td
									className={cx(
										"px-3 py-2.5 font-mono",
										invoice.status === "overdue"
											? "text-primary"
											: "text-muted-foreground",
									)}
								>
									{invoice.due}
								</td>
								<td className="px-3 py-2.5">
									<span
										className={cx(
											"inline-flex items-center gap-1.5 whitespace-nowrap",
											statusTone(invoice.status),
										)}
									>
										<span
											aria-hidden="true"
											className={cx(
												"size-1.5 rounded-full",
												dot[invoice.status],
											)}
										/>
										{labels[invoice.status]}
									</span>
								</td>
								<td className="px-3 py-2.5 text-end tabular-nums text-foreground">
									{money(invoice.amount)}
								</td>
								<td className="py-2.5 ps-3 pe-4 text-end font-medium text-title-foreground tabular-nums">
									{invoice.balance ? money(invoice.balance) : "—"}
								</td>
							</tr>
						))}
						{visible.length === 0 && (
							<tr>
								<td
									colSpan={8}
									className="h-24 text-center text-muted-foreground"
								>
									No invoice matches.
								</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>
		</section>
	);
};
