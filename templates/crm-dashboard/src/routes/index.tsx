import { createFileRoute } from "@tanstack/react-router";
import {
	DealGrowth,
	LeadSources,
	RevenueOverview,
	RevenueWon,
} from "#/components/dashboard/charts";
import { KpiCard } from "#/components/dashboard/kpi-card";
import { RecentActivity, TopAccounts } from "#/components/dashboard/rail";
import { kpis } from "#/data/crm";

export const Route = createFileRoute("/")({ component: Dashboard });

/**
 * Deux colonnes : le contenu principal (titre, indicateurs, revenu, sources et
 * croissance) et une colonne de suivi a droite (revenu gagne, comptes, activite).
 */
function Dashboard() {
	return (
		<div className="mx-auto grid max-w-336 gap-3.5 xl:grid-cols-[minmax(0,1fr)_21rem]">
			<div className="flex min-w-0 flex-col gap-3.5">
				<header>
					<h1 className="text-lg font-medium tracking-tight text-title-foreground sm:text-xl">
						Sales overview
					</h1>
					<p className="mt-1 text-[13px] text-muted-foreground">
						Track your pipeline and see what moves revenue this month.
					</p>
				</header>

				<section aria-label="Key metrics" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
					{kpis.map((kpi) => (
						<KpiCard key={kpi.label} kpi={kpi} />
					))}
				</section>

				<div>
					<RevenueOverview />
				</div>

				<div className="grid gap-3.5 lg:grid-cols-2">
					<LeadSources />
					<DealGrowth />
				</div>
			</div>

			<aside aria-label="Highlights" className="flex min-w-0 flex-col gap-3.5">
				<RevenueWon />
				<TopAccounts />
				<RecentActivity />
			</aside>
		</div>
	);
}
