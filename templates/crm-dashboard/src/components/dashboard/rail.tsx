import { activity, compactMoney, topAccounts } from "#/data/crm";
import { cx } from "#/lib/utils";
import { Panel, ViewAll } from "./panel";

/** Mini-courbe decorative, couleur par `currentColor` (--primary). */
function Spark({ series }: { series: number[] }) {
	const w = 56;
	const h = 20;
	const min = Math.min(...series);
	const span = Math.max(...series) - min || 1;
	const step = w / (series.length - 1);
	const line = series
		.map(
			(v, i) =>
				`${(i * step).toFixed(1)},${(h - ((v - min) / span) * (h - 4) - 2).toFixed(1)}`,
		)
		.join(" ");
	return (
		<svg
			viewBox={`0 0 ${w} ${h}`}
			className="h-5 w-14 shrink-0 overflow-visible text-primary"
			fill="none"
			aria-hidden="true"
		>
			<polyline
				points={line}
				className="stroke-current"
				strokeWidth={1.5}
				strokeLinecap="round"
				strokeLinejoin="round"
				vectorEffect="non-scaling-stroke"
			/>
		</svg>
	);
}

export function TopAccounts() {
	return (
		<Panel
			title="Top accounts"
			action={<ViewAll href="#accounts" />}
			bodyClassName="px-3 pt-3 pb-3"
		>
			<ol className="flex flex-col">
				{topAccounts.map((account, index) => (
					<li
						key={account.name}
						className="flex items-center gap-2 rounded-ui px-1.5 py-1.5 transition-colors duration-150 hover:bg-(--overlay-lighter)"
					>
						<span className="w-3 text-center text-sm text-muted-foreground tabular-nums">
							{index + 1}
						</span>
						<span className="grid size-8 shrink-0 place-items-center rounded-ui bg-muted text-subtitle-foreground">
							<span
								aria-hidden="true"
								className={cx("iconify size-4", account.icon)}
							/>
						</span>
						<div className="min-w-0 flex-1">
							<p className="truncate text-xs font-medium text-title-foreground">
								{account.name}
							</p>
							<p className="text-xs text-muted-foreground tabular-nums">
								{compactMoney.format(account.value)}
							</p>
						</div>
						<span className="inline-flex items-center gap-0.5 text-xs font-medium text-success-text tabular-nums">
							<span
								aria-hidden="true"
								className="iconify ph--arrow-up size-3"
							/>
							{account.change}%
						</span>
						<Spark series={account.series} />
					</li>
				))}
			</ol>
		</Panel>
	);
}

export function RecentActivity() {
	return (
		<Panel title="Recent activity" action={<ViewAll href="#activity" />}>
			<ul className="flex flex-col gap-4">
				{activity.map((item) => (
					<li key={item.title} className="flex items-start gap-2.5">
						<span
							className={cx(
								"grid size-8 shrink-0 place-items-center rounded-ui",
								item.tone,
							)}
						>
							<span
								aria-hidden="true"
								className={cx("iconify size-4", item.icon)}
							/>
						</span>
						<div className="min-w-0 flex-1">
							<p className="text-xs font-medium text-title-foreground">
								{item.title}
							</p>
							<p className="truncate text-xs text-muted-foreground">
								{item.meta}
							</p>
						</div>
						<span className="shrink-0 pt-0.5 text-xs text-muted-foreground">
							{item.time}
						</span>
					</li>
				))}
			</ul>
		</Panel>
	);
}
