import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from "#/components/jk/card";
import type { TsChartConfig } from "#/components/jk/ts-chart";
import { TsBarChart } from "#/components/jk/ts-bar-chart";
import { kpis } from "../data/dashboard-data";
import { formatCurrency } from "../data/revenue";

const series = ["online", "email", "referral"] as const;

const config = {
	online: { label: "Online", color: "var(--chart-1)" },
	// Keep Axon's palette, with the soft orange assigned to Referral.
	email: {
		label: "Email",
		color: "var(--destructive)",
	},
	referral: {
		label: "Referral",
		color: "color-mix(in oklab, var(--chart-2) 45%, var(--card))",
	},
} satisfies TsChartConfig;

// Daily shape follows the same month-to-date rhythm as the Runs over time
// reference: early peak, mid-month dip, then a steady recovery.
const dailyShape = [
	5.1, 5.7, 6.3, 6.8, 7.2, 5.4, 5.6, 7.7, 7.6, 7.4, 7.1, 6.8, 4.3, 3.9, 5.3,
	4.8, 4.4, 4.1, 3.9, 1.9, 1.9, 4.2, 4.2, 4.6, 5.0, 5.4, 4.1, 4.6, 7.1, 7.6,
];
const currentRevenue = Number(kpis[0].value.replace(/[$,]/g, ""));
const dailyShapeTotal = dailyShape.reduce((sum, value) => sum + value, 0);
const dailyTotals = dailyShape.map((value) =>
	Math.round((currentRevenue * value) / dailyShapeTotal),
);
dailyTotals[dailyTotals.length - 1] +=
	currentRevenue - dailyTotals.reduce((sum, value) => sum + value, 0);

// Keep the three grouped series balanced enough to read at daily scale while
// preserving each day's total revenue. These are presentation values for the
// dashboard preview, not a channel-level accounting export.
const dailyMix = dailyShape.map((_, index) => {
	const online = 0.47 + (index % 5) * 0.015;
	const email = 0.31 + ((index * 2) % 4) * 0.012;
	return { online, email, referral: 1 - online - email };
});

const dailyRevenue = dailyTotals.map((total, index) => {
	const mix = dailyMix[index];
	const online = Math.round(total * mix.online);
	const email = Math.round(total * mix.email);
	const day = index + 1;
	return {
		day: `Jul ${day}`,
		online,
		email,
		referral: total - online - email,
	};
});

const formatRevenueAxis = (value: number) => {
	if (value === 0) return "0";
	if (value < 1000) return String(Math.round(value));
	const thousands = value / 1000;
	return `${Number.isInteger(thousands) ? thousands : thousands.toFixed(1)}k`;
};

const formatTooltipRevenue = (value: number) =>
	`$${Math.round(value).toLocaleString("en-US")}`;

function Legend() {
	return (
		<ul className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-sm text-muted-foreground">
			{series.map((key) => (
				<li key={key} className="flex items-center gap-1.5">
					<span
						aria-hidden="true"
						className="h-1 w-2.5 rounded-full"
						style={{ background: config[key].color }}
					/>
					{config[key].label}
				</li>
			))}
		</ul>
	);
}

export const RevenueChart = () => (
	<Card className="flex min-w-0 flex-col">
		<CardHeader
			direction="row"
			className="flex-wrap items-start justify-between gap-x-4 gap-y-3"
		>
			<div className="flex min-w-0 flex-col gap-1">
				<CardTitle level={2} size="sm" weight="medium">
					Revenue overview
				</CardTitle>
				<CardDescription>
					{formatCurrency(currentRevenue)} revenue · {kpis[0].change} vs last
					month
				</CardDescription>
			</div>
			<Legend />
		</CardHeader>
		<TsBarChart
			data={dailyRevenue}
			index="day"
			series={series}
			config={config}
			ariaLabel="Daily revenue by acquisition channel"
			layout="stacked"
			flatBars
			barRadius={5}
			segmentGap={2}
			solidGrid
			barMaxThickness={16}
			height="auto"
			chartClassName="!h-[280px] lg:!h-[320px] xl:!h-[360px]"
			legend={false}
			yFormat={formatCurrency}
			tooltipFormat={formatTooltipRevenue}
			tooltipTitle={(day) => `${day}, 2025`}
			tooltipVariant="breakdown"
			axisFormat={formatRevenueAxis}
		/>
	</Card>
);
