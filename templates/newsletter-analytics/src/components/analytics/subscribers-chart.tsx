import type { TsChartConfig } from "#/components/jk/ts-chart";
import { TsLegend } from "#/components/jk/ts-chart";
import { TsLineChart } from "#/components/jk/ts-line-chart";
import { monthlySubscribers, subscriberAnnotations } from "#/data/analytics";
import { SectionHeading } from "./section-heading";

// Constantes de module : TsLineChart memoise sa definition sur ces references.
const series = ["current", "previous"] as const;
const compare = ["previous"] as const;

const config = {
	current: { label: "This period", color: "var(--primary)" },
	previous: {
		label: "Previous period",
		color: "color-mix(in oklab, var(--primary) 45%, var(--card))",
	},
} satisfies TsChartConfig;

export function SubscribersChart() {
	return (
		<section
			aria-labelledby="subscribers-title"
			className="flex flex-col gap-5 p-4 sm:p-5"
		>
			<SectionHeading
				id="subscribers-title"
				title="Subscribers"
				description="Total active subscribers by month, compared with the previous 12 months."
				aside={<TsLegend series={series} config={config} />}
			/>
			<TsLineChart
				data={monthlySubscribers}
				index="month"
				series={series}
				compare={compare}
				config={config}
				annotations={subscriberAnnotations}
				ariaLabel="Active subscribers by month, this period and previous period"
				legend={false}
				height={260}
				points
			/>
		</section>
	);
}
