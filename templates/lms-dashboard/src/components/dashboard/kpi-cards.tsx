import { Card } from "#/components/jk/card";
import type { Kpi } from "#/data/lms";
import { cx } from "#/lib/utils";

const WIDTH = 64;
const HEIGHT = 32;
const INSET = 2;

function Sparkline({ values }: { values: number[] }) {
	const min = Math.min(...values);
	const span = Math.max(...values) - min || 1;
	const points = values.map((value, i) => [
		INSET + (i / (values.length - 1)) * (WIDTH - INSET * 2),
		HEIGHT - INSET - ((value - min) / span) * (HEIGHT - INSET * 2),
	]);
	return (
		<svg
			aria-hidden="true"
			viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
			className="h-8 w-16 shrink-0 fill-none stroke-chart-1"
			strokeWidth={1.75}
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<polyline points={points.map((p) => p.join(",")).join(" ")} />
		</svg>
	);
}

function KpiCard({ kpi }: { kpi: Kpi }) {
	const up = kpi.change >= 0;
	return (
		<Card size="none" className="flex flex-col gap-3 rounded-2xl p-5">
			<div className="flex items-center justify-between gap-3 text-muted-foreground">
				<dt className="truncate">{kpi.label}</dt>
				<span
					aria-hidden="true"
					className={cx("iconify size-4.5 shrink-0", kpi.icon)}
				/>
			</div>
			<dd className="flex items-end justify-between gap-3">
				<div className="whitespace-nowrap">
					<p className="text-2xl font-semibold tracking-tight text-title-foreground tabular-nums">
						{kpi.value}
					</p>
					<p className="mt-1 text-[0.8125rem] text-muted-foreground">
						<span
							className={cx(
								"font-medium tabular-nums",
								up ? "text-success-text" : "text-destructive-text",
							)}
						>
							{up ? "+" : "−"}
							{Math.abs(kpi.change).toFixed(1)}%
						</span>{" "}
						vs last period
					</p>
				</div>
				<Sparkline values={kpi.trend} />
			</dd>
		</Card>
	);
}

export function KpiCards({ kpis }: { kpis: Kpi[] }) {
	return (
		<dl className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
			{kpis.map((kpi) => (
				<KpiCard key={kpi.label} kpi={kpi} />
			))}
		</dl>
	);
}
