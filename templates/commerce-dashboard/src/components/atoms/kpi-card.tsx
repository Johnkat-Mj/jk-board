import { Card } from "#/components/jk/card";
import type { Kpi } from "#/components/data/dashboard-data";
import { cx } from "#/lib/utils";

/** Mini-courbe decorative : couleur portee par `currentColor` (un token). */
function Sparkline({ series }: { series: number[] }) {
	const w = 96;
	const h = 32;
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
			className="h-8 w-20 shrink-0 overflow-visible"
			fill="none"
			aria-hidden="true"
			preserveAspectRatio="none"
		>
			<polygon
				points={`${line} ${w},${h} 0,${h}`}
				className="fill-current opacity-10"
			/>
			<polyline
				points={line}
				className="stroke-current"
				strokeWidth={1.75}
				strokeLinecap="round"
				strokeLinejoin="round"
				vectorEffect="non-scaling-stroke"
			/>
		</svg>
	);
}

export const KpiCard = ({
	label,
	value,
	subtitle,
	change,
	trend,
	icon,
	tile,
	series,
}: Kpi) => {
	const up = trend === "up";

	return (
		<Card className="flex flex-col gap-3 p-4">
			<div className="flex items-center gap-3">
				<span
					className={cx(
						"grid size-8 shrink-0 place-items-center rounded-lg",
						tile,
					)}
				>
					<span aria-hidden="true" className={cx("iconify size-4.5", icon)} />
				</span>
				<p className="text-[13px] font-medium text-muted-foreground">{label}</p>
			</div>

			<div className="flex items-end justify-between gap-3">
				<div className="min-w-0">
					<p className="text-2xl font-medium leading-none tracking-tight text-title-foreground tabular-nums">
						{value}
					</p>
					<p className="mt-2 flex items-center gap-1 whitespace-nowrap text-xs text-muted-foreground">
						<span
							className={cx(
								"inline-flex items-center gap-0.5 font-semibold tabular-nums",
								up ? "text-success-text" : "text-destructive-text",
							)}
						>
							<span
								aria-hidden="true"
								className={cx(
									"iconify size-3.5",
									up
										? "solar--arrow-right-up-linear"
										: "solar--arrow-right-down-linear",
								)}
							/>
							{change}
						</span>
						{subtitle}
					</p>
				</div>
				<span className={up ? "text-success" : "text-destructive"}>
					<Sparkline series={series} />
				</span>
			</div>
		</Card>
	);
};
