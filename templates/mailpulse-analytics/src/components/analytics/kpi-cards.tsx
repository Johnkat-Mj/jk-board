import { Badge } from "#/components/jk/badge";
import { type Kpi, kpis } from "#/data/analytics";
import { cx } from "#/lib/utils";

function KpiCard({ kpi }: { kpi: Kpi }) {
	const up = kpi.change >= 0;
	return (
		<div className="flex flex-col gap-1.5 rounded-xl border border-border bg-card px-3.5 py-3">
			<dt className="flex items-center gap-2 text-sm text-muted-foreground">
				<span
					aria-hidden="true"
					className={cx("size-2 rounded-full", kpi.dot)}
				/>
				{kpi.label}
			</dt>
			<dd className="flex items-center justify-between gap-2">
				<span className="text-xl font-medium tracking-tight text-title-foreground tabular-nums">
					{kpi.value}
				</span>
				<Badge
					variant={up ? "success" : "destructive"}
					className="gap-0.5 px-1"
				>
					<span
						aria-hidden="true"
						className={`iconify size-3.5 ${up ? "ph--trend-up" : "ph--trend-down"}`}
					/>
					<span className="tabular-nums">
						{up ? "+" : "−"}
						{Math.abs(kpi.change).toFixed(1)}%
					</span>
				</Badge>
			</dd>
		</div>
	);
}

export function KpiCards() {
	return (
		<dl className="grid gap-2.5 px-4 pb-3.5 sm:grid-cols-2 xl:grid-cols-4">
			{kpis.map((kpi) => (
				<KpiCard key={kpi.label} kpi={kpi} />
			))}
		</dl>
	);
}
