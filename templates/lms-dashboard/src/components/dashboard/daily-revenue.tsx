import { TsBarChart } from "#/components/jk/ts-bar-chart";
import { type TsChartConfig, TsLegend } from "#/components/jk/ts-chart";
import { type getRevenue, money } from "#/data/lms";
import { Panel } from "./panel";

const series = ["courses", "subscriptions"] as const;

const config = {
	courses: { label: "Courses", color: "var(--chart-1)" },
	subscriptions: { label: "Subscriptions", color: "var(--chart-2)" },
} satisfies TsChartConfig;

const usd = (value: number) => money.format(value);

export function DailyRevenue({
	revenue,
	className,
}: {
	revenue: ReturnType<typeof getRevenue>;
	className?: string;
}) {
	return (
		<Panel
			title="Daily revenue"
			action={<TsLegend series={series} config={config} />}
			className={className}
		>
			<dl className="flex flex-wrap gap-x-10 gap-y-3">
				{revenue.figures.map((figure) => (
					<div key={figure.label} className="flex flex-col-reverse">
						<dt className="text-[0.8125rem] text-muted-foreground">
							{figure.label}
						</dt>
						<dd className="text-xl font-semibold tracking-tight text-title-foreground tabular-nums">
							{figure.value}
						</dd>
					</div>
				))}
			</dl>
			<TsBarChart
				data={revenue.rows}
				index="day"
				series={series}
				config={config}
				layout="stacked"
				ariaLabel="Revenue per day, from courses and from subscriptions"
				legend={false}
				flatBars
				barRadius={4}
				segmentGap={2}
				height={264}
				yFormat={usd}
				className="mt-auto"
			/>
		</Panel>
	);
}
