import { cx } from "@/lib/utils";

const currency = "€";
const yearTotal = 455600;
const slowAfter = 30;
const clients = [
	{ name: "Northwind Traders", billed: 68400, days: 22 },
	{ name: "Globex", billed: 52100, days: 41 },
	{ name: "Soylent Co.", billed: 41800, days: 9 },
	{ name: "Hooli", billed: 33600, days: 14 },
	{ name: "Initech", billed: 27900, days: 27 },
];

const top = Math.max(...clients.map((client) => client.billed), 1);
const share = Math.round(
	(clients.reduce((sum, client) => sum + client.billed, 0) /
		Math.max(yearTotal, 1)) *
		100,
);

export const Clients01 = () => {
	return (
		<section className="flex flex-col gap-3 rounded-card bg-background p-5 ring-1 ring-border">
			<div className="flex items-baseline gap-3">
				<h2 className="text-sm font-medium text-title-foreground">
					Top clients
				</h2>
				<span className="hidden text-xs text-muted-foreground sm:inline">
					billed this year · {share}% from {clients.length} clients
				</span>
				<a
					href="/"
					className="ms-auto text-xs font-medium text-title-foreground hover:underline"
				>
					All clients →
				</a>
			</div>
			<ul>
				{clients.map((client) => (
					<li
						key={client.name}
						className="group grid h-9 grid-cols-[7.5rem_minmax(0,1fr)_2.5rem_2.75rem] items-center gap-3 border-t border-border text-xs first:border-t-0 sm:grid-cols-[9rem_minmax(0,1fr)_2.75rem_2.75rem]"
					>
						<span className="truncate text-foreground group-hover:text-title-foreground">
							{client.name}
						</span>
						<span className="flex items-center">
							<span
								className="h-3 rounded-[2px] bg-title-foreground/80 transition-colors group-hover:bg-title-foreground"
								style={{ width: `${((client.billed / top) * 78).toFixed(1)}%` }}
							/>
							<span className="ms-2 font-medium whitespace-nowrap text-title-foreground tabular-nums">
								{currency}
								{client.billed.toLocaleString("en-US")}
							</span>
						</span>
						<span className="text-end text-muted-foreground tabular-nums">
							{Math.round((client.billed / Math.max(yearTotal, 1)) * 100)}%
						</span>
						<span
							className={cx(
								"text-end tabular-nums",
								client.days > slowAfter
									? "text-primary"
									: "text-muted-foreground",
							)}
							title="Average days to pay"
						>
							{client.days} d
						</span>
					</li>
				))}
			</ul>
		</section>
	);
};
