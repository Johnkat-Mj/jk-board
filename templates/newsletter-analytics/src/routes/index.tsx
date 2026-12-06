import { createFileRoute } from "@tanstack/react-router";
import { CohortRetention } from "#/components/analytics/cohort-retention";
import { GrowthBreakdown } from "#/components/analytics/growth-breakdown";
import { KpiStrip } from "#/components/analytics/kpi-strip";
import { PageHeader } from "#/components/analytics/page-header";
import { SubscribersChart } from "#/components/analytics/subscribers-chart";
import { Card } from "#/components/jk/card";

export const Route = createFileRoute("/")({ component: AnalyticsPage });

function AnalyticsPage() {
	return (
		<div className="mx-auto flex max-w-7xl flex-col gap-5">
			<PageHeader />

			{/* Une seule carte, decoupee en sections par des filets. */}
			<Card
				size="none"
				className="divide-y divide-border overflow-hidden rounded-card"
			>
				<KpiStrip />
				<SubscribersChart />
				<div className="grid divide-y divide-border lg:grid-cols-[minmax(0,1fr)_22rem] lg:divide-x lg:divide-y-0">
					<CohortRetention />
					<GrowthBreakdown />
				</div>
			</Card>
		</div>
	);
}
