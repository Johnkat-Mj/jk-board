import { Badge } from "#/components/jk/badge";
import { type Kpi, kpis } from "#/data/analytics";

function KpiItem({ kpi }: { kpi: Kpi }) {
	const up = kpi.change >= 0;
	return (
		<div className="flex flex-col gap-2 bg-card p-4 sm:p-5">
			<dt className="text-sm text-muted-foreground">{kpi.label}</dt>
			<dd className="flex flex-wrap items-center gap-2">
				<span className="text-2xl font-medium tracking-tight text-title-foreground tabular-nums">
					{kpi.value}
				</span>
				<Badge variant={up ? "success" : "destructive"} radius="full">
					<span
						aria-hidden="true"
						className={`iconify size-3 ${up ? "ph--arrow-up-right" : "ph--arrow-down-right"}`}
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

/** Les quatre indicateurs, separes par des filets. */
export function KpiStrip() {
	// Les filets sont l'espace de 1px entre les cases, sur fond de bordure :
	// ils suivent la grille quel que soit le nombre de colonnes.
	return (
		<dl className="grid gap-px bg-border sm:grid-cols-2 xl:grid-cols-4">
			{kpis.map((kpi) => (
				<KpiItem key={kpi.label} kpi={kpi} />
			))}
		</dl>
	);
}
