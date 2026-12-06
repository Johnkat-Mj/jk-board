import { useState } from "react";
import { Button } from "@/components/jk/button";
import { Icon } from "@/components/jk/icon";
import { cx } from "@/lib/utils";

const currency = "$";

type Account = {
	name: string;
	plan: string;
	seats: number;
	mrr: number;
	usage: number;
	renews: string;
	health: "good" | "watch" | "risk";
};

const accounts: Account[] = [
	{
		name: "Northwind Traders",
		plan: "Business",
		seats: 48,
		mrr: 2400,
		usage: 82,
		renews: "Dec 02",
		health: "good",
	},
	{
		name: "Globex",
		plan: "Business",
		seats: 35,
		mrr: 1750,
		usage: 64,
		renews: "Nov 18",
		health: "good",
	},
	{
		name: "Umbrella Group",
		plan: "Enterprise",
		seats: 120,
		mrr: 7200,
		usage: 91,
		renews: "Jan 09",
		health: "good",
	},
	{
		name: "Hooli",
		plan: "Team",
		seats: 14,
		mrr: 420,
		usage: 38,
		renews: "Nov 11",
		health: "risk",
	},
	{
		name: "Initech",
		plan: "Team",
		seats: 22,
		mrr: 660,
		usage: 55,
		renews: "Dec 21",
		health: "watch",
	},
	{
		name: "Acme Corporation",
		plan: "Business",
		seats: 40,
		mrr: 2000,
		usage: 73,
		renews: "Feb 03",
		health: "good",
	},
	{
		name: "Soylent Co.",
		plan: "Team",
		seats: 9,
		mrr: 270,
		usage: 21,
		renews: "Nov 07",
		health: "risk",
	},
	{
		name: "Stark Logistics",
		plan: "Enterprise",
		seats: 86,
		mrr: 5160,
		usage: 77,
		renews: "Mar 14",
		health: "watch",
	},
];

const healthFilters = [
	{ key: "all", label: "All" },
	{ key: "good", label: "Healthy" },
	{ key: "watch", label: "Watch" },
	{ key: "risk", label: "At risk" },
] as const;

const columnToggles = [
	{ key: "seats", label: "Seats" },
	{ key: "usage", label: "Usage" },
	{ key: "renews", label: "Renews" },
] as const;

const healthLabel = { good: "Healthy", watch: "Watch", risk: "At risk" };
const healthIcon = {
	good: "ph--check-circle",
	watch: "ph--eye",
	risk: "ph--warning",
};

const money = (value: number) => currency + value.toLocaleString("en-US");

export const Table05 = () => {
	const [dense, setDense] = useState(false);
	const [health, setHealth] = useState<"all" | Account["health"]>("all");
	const [cols, setCols] = useState({ seats: true, usage: true, renews: true });

	const list = accounts.filter(
		(row) => health === "all" || row.health === health,
	);
	const seats = list.reduce((sum, row) => sum + row.seats, 0);
	const mrr = list.reduce((sum, row) => sum + row.mrr, 0);
	const pad = dense ? "py-1.5" : "py-3";

	return (
		<section className="flex flex-col overflow-hidden rounded-card bg-background ring-1 ring-border">
			<div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
				<h2 className="text-sm font-medium text-title-foreground">Accounts</h2>
				<div
					role="tablist"
					aria-label="Health"
					className="flex gap-0.5 rounded-ui bg-muted p-0.5"
				>
					{healthFilters.map((filter) => (
						<button
							key={filter.key}
							type="button"
							role="tab"
							onClick={() => setHealth(filter.key)}
							aria-selected={health === filter.key}
							className="cursor-pointer rounded-[calc(var(--radius-ui)-2px)] px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-title-foreground aria-selected:bg-background aria-selected:text-title-foreground aria-selected:shadow-xs"
						>
							{filter.label}
						</button>
					))}
				</div>
				<div className="ms-auto flex items-center gap-1.5">
					{columnToggles.map((toggle) => (
						<button
							key={toggle.key}
							type="button"
							onClick={() =>
								setCols({ ...cols, [toggle.key]: !cols[toggle.key] })
							}
							aria-pressed={cols[toggle.key]}
							className={cx(
								"h-7 cursor-pointer rounded-ui px-2.5 text-xs font-medium ring-1 ring-border transition-colors",
								cols[toggle.key]
									? "bg-muted text-title-foreground"
									: "text-muted-foreground line-through",
							)}
						>
							{toggle.label}
						</button>
					))}
					<Button
						size="xs"
						variant="outline"
						className="gap-1.5"
						onPress={() => setDense(!dense)}
					>
						<Icon name="ph--rows" size="xs" />
						{dense ? "Comfortable" : "Compact"}
					</Button>
				</div>
			</div>

			<div className="max-h-96 overflow-auto">
				<table className="w-full min-w-[640px] text-xs">
					<thead className="sticky top-0 z-10 bg-background">
						<tr className="border-b border-border text-left font-mono text-[11px] tracking-[.06em] text-muted-foreground uppercase">
							<th className="px-4 py-2.5 font-medium">Account</th>
							<th className="px-3 py-2.5 font-medium">Plan</th>
							{cols.seats && (
								<th className="px-3 py-2.5 text-end font-medium">Seats</th>
							)}
							{cols.usage && <th className="px-3 py-2.5 font-medium">Usage</th>}
							{cols.renews && (
								<th className="px-3 py-2.5 font-medium">Renews</th>
							)}
							<th className="px-3 py-2.5 font-medium">Health</th>
							<th className="py-2.5 ps-3 pe-4 text-end font-medium">MRR</th>
						</tr>
					</thead>
					<tbody>
						{list.map((row) => (
							<tr
								key={row.name}
								className="border-b border-border transition-colors hover:bg-muted/40"
							>
								<td
									className={cx("px-4 font-medium text-title-foreground", pad)}
								>
									{row.name}
								</td>
								<td className={cx("px-3 text-muted-foreground", pad)}>
									{row.plan}
								</td>
								{cols.seats && (
									<td
										className={cx(
											"px-3 text-end tabular-nums text-foreground",
											pad,
										)}
									>
										{row.seats}
									</td>
								)}
								{cols.usage && (
									<td className={cx("px-3", pad)}>
										<span className="flex items-center gap-2">
											<span className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
												<span
													className={cx(
														"block h-full rounded-full",
														row.usage < 40 ? "bg-border-strong" : "bg-primary",
													)}
													style={{ width: `${row.usage}%` }}
												/>
											</span>
											<span className="font-mono text-muted-foreground tabular-nums">
												{row.usage}%
											</span>
										</span>
									</td>
								)}
								{cols.renews && (
									<td
										className={cx("px-3 font-mono text-muted-foreground", pad)}
									>
										{row.renews}
									</td>
								)}
								<td className={cx("px-3", pad)}>
									<span
										className={cx(
											"inline-flex items-center gap-1.5 whitespace-nowrap",
											row.health === "risk"
												? "text-primary"
												: "text-foreground",
										)}
									>
										<span
											aria-hidden="true"
											className={cx("iconify size-3.5", healthIcon[row.health])}
										/>
										{healthLabel[row.health]}
									</span>
								</td>
								<td
									className={cx(
										"ps-3 pe-4 text-end font-medium text-title-foreground tabular-nums",
										pad,
									)}
								>
									{money(row.mrr)}
								</td>
							</tr>
						))}
					</tbody>
					<tfoot className="sticky bottom-0 bg-muted">
						<tr className="font-medium text-title-foreground">
							<td className="px-4 py-2.5" colSpan={2}>
								{list.length} accounts
							</td>
							{cols.seats && (
								<td className="px-3 py-2.5 text-end tabular-nums">{seats}</td>
							)}
							{cols.usage && <td className="px-3 py-2.5" />}
							{cols.renews && <td className="px-3 py-2.5" />}
							<td className="px-3 py-2.5" />
							<td className="py-2.5 ps-3 pe-4 text-end tabular-nums">
								{money(mrr)}
							</td>
						</tr>
					</tfoot>
				</table>
			</div>
		</section>
	);
};
