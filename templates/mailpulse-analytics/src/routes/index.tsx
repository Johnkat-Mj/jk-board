import { createFileRoute } from "@tanstack/react-router";
import { CohortGrid } from "#/components/analytics/cohort-grid";
import { GrowthBreakdown } from "#/components/analytics/growth-breakdown";
import { KpiCards } from "#/components/analytics/kpi-cards";
import { PageHeader } from "#/components/analytics/page-header";
import { SubscribersChart } from "#/components/analytics/subscribers-chart";

export const Route = createFileRoute("/")({ component: AnalyticsPage });

/**
 * Le contenu du panneau (pose par `__root`), comme la maquette : en-tete et indicateurs, puis le
 * graphique, puis la cohort grid et la croissance cote a cote, separes par des
 * filets.
 */
function AnalyticsPage() {
	return (
		<>
			<div className="border-b border-border">
				<PageHeader />
				<KpiCards />
			</div>
			<SubscribersChart />
			<div className="grid border-t border-border lg:grid-cols-[minmax(0,1fr)_23rem]">
				<CohortGrid />
				<div className="border-t border-border lg:border-t-0 lg:border-l">
					<GrowthBreakdown />
				</div>
			</div>
		</>
	);
}
