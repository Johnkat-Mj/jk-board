import { createFileRoute } from "@tanstack/react-router";
import {
	ClosingPanel,
	CumulativePanel,
	FunnelPanel,
	KpiTiles,
	MixPanel,
	QuotaPanel,
	ResultsPanel,
	RevenueHero,
} from "#/components/sales/overview";
import { PageHeader } from "#/components/sales/page-header";

export const Route = createFileRoute("/")({
	head: () => ({ meta: [{ title: "Overview — Kasa Sales" }] }),
	component: OverviewPage,
});

/**
 * Vue d'ensemble, sur une grille de 12 colonnes comme la maquette : chiffre
 * du trimestre et indicateurs, puis graphiques par paires, puis les affaires a
 * conclure et le fil des resultats. Tout passe sur une colonne sous 1100px.
 */
function OverviewPage() {
	return (
		<>
			<PageHeader title="Overview" />
			<div className="grid grid-cols-12 gap-4">
				<RevenueHero className="col-span-12 xl:col-span-5" />
				<KpiTiles className="col-span-12 xl:col-span-7" />
				<CumulativePanel className="col-span-12 xl:col-span-8" />
				<FunnelPanel className="col-span-12 xl:col-span-4" />
				<QuotaPanel className="col-span-12 xl:col-span-6" />
				<MixPanel className="col-span-12 xl:col-span-6" />
				<ClosingPanel className="col-span-12 xl:col-span-8" />
				<ResultsPanel className="col-span-12 xl:col-span-4" />
			</div>
		</>
	);
}
