import { Card } from "#/components/jk/card";
import type { Kpi } from "#/data/crm";
import { cx } from "#/lib/utils";

/** Indicateur : icone et libelle en tete, valeur, puis variation. Tient a 4 colonnes. */
export function KpiCard({ kpi }: { kpi: Kpi }) {
	const good = kpi.invert ? kpi.change < 0 : kpi.change >= 0;
	const up = kpi.change >= 0;
	return (
		<Card
			size="none"
			shadow={false}
			className="flex flex-col gap-2 rounded-ui p-3 shadow-xs sm:p-3.5"
		>
			<div className="flex items-center gap-2.5">
				<span
					className={cx(
						"grid size-8 shrink-0 place-items-center rounded-ui",
						kpi.tone,
					)}
				>
					<span aria-hidden="true" className={cx("iconify size-4", kpi.icon)} />
				</span>
				<p className="truncate text-xs text-muted-foreground">{kpi.label}</p>
			</div>
			<p className="text-lg font-medium tracking-tight text-title-foreground tabular-nums sm:text-xl">
				{kpi.value}
			</p>
			<p className="flex flex-wrap items-center gap-x-1.5 text-xs text-muted-foreground">
				<span
					className={cx(
						"inline-flex items-center gap-0.5 font-medium tabular-nums",
						good ? "text-success-text" : "text-destructive-text",
					)}
				>
					<span
						aria-hidden="true"
						className={cx(
							"iconify size-3.5",
							up ? "ph--arrow-up" : "ph--arrow-down",
						)}
					/>
					{Math.abs(kpi.change).toFixed(1)}%
				</span>
				vs last month
			</p>
		</Card>
	);
}
