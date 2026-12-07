import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CourseHealth } from "#/components/dashboard/course-health";
import { DailyRevenue } from "#/components/dashboard/daily-revenue";
import { KpiCards } from "#/components/dashboard/kpi-cards";
import { NextPayout } from "#/components/dashboard/next-payout";
import { RecentEnrolments } from "#/components/dashboard/recent-enrolments";
import { ThisWeek } from "#/components/dashboard/this-week";
import { PageHeader } from "#/components/layout/page-header";
import { getKpis, getRevenue } from "#/data/lms";

export const Route = createFileRoute("/")({ component: Overview });

const split =
	"grid gap-4 sm:gap-5 xl:grid-cols-[minmax(0,1fr)_21rem] *:min-w-0";

function Overview() {
	const [range, setRange] = useState("14");
	const days = Number(range);
	const kpis = useMemo(() => getKpis(days), [days]);
	const revenue = useMemo(() => getRevenue(days), [days]);

	return (
		<div className="mx-auto flex max-w-360 flex-col gap-4 sm:gap-5">
			<PageHeader range={range} onRangeChange={setRange} />
			<KpiCards kpis={kpis} />
			<div className={split}>
				<DailyRevenue revenue={revenue} />
				<ThisWeek />
			</div>
			<CourseHealth />
			<div className={split}>
				<RecentEnrolments />
				<NextPayout />
			</div>
		</div>
	);
}
