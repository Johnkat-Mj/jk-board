import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "#/components/jk/select";
import type { ChartPoint } from "@tanstack/charts";
import { defineChart, link, rect, text } from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react/tooltip";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { TsAreaChart } from "#/components/jk/ts-area-chart";
import {
	chartTooltip,
	gridTheme,
	paletteStyle,
	type TsChartConfig,
	TsTooltipBody,
} from "#/components/jk/ts-chart";
import { TsLineChart } from "#/components/jk/ts-line-chart";
import { TsPieChart } from "#/components/jk/ts-pie-chart";
import {
	compactMoney,
	dailyWon,
	dealsCreated,
	leadSources,
	money,
	monthlyRevenue,
	numberFormat,
	revenueWon,
} from "#/data/crm";
import { Panel } from "./panel";

/*
 * Les graphiques sont rendus sans leur propre cadre (pas de `title`) : c'est
 * `Panel` qui porte la carte, pour que toute la page ait la meme surface.
 * Series et configs sont des constantes de module : chaque graphique memoise
 * sa definition sur ces references.
 */

function PeriodSelect({
	label,
	items,
	defaultKey,
}: {
	label: string;
	items: string[];
	defaultKey: string;
}) {
	return (
		<Select aria-label={label} defaultSelectedKey={defaultKey} className="w-36">
			<SelectTrigger size="sm" />
			<SelectContent
				items={items.map((id) => ({ id }))}
				popover={{ placement: "bottom end" }}
			>
				{(item) => <SelectItem id={item.id}>{item.id}</SelectItem>}
			</SelectContent>
		</Select>
	);
}

// ----------------------------------------------------------- revenue overview

const revenueSeries = ["current", "previous"] as const;
const revenueConfig = {
	current: { label: "This year", color: "var(--chart-1)" },
	previous: {
		label: "Last year",
		color: "color-mix(in oklab, var(--chart-1) 25%, transparent)",
	},
} satisfies TsChartConfig;

const REVENUE_CELLS = 10;
const REVENUE_PER_CELL = 15_000;
const REVENUE_COLUMN = 0.2;
const REVENUE_GAP = 0.015;
const revenueTop = REVENUE_CELLS * REVENUE_PER_CELL;

type RevenueCell = {
	kind: "cell";
	key: string;
	month: string;
	center: number;
	x1: number;
	x2: number;
	y1: number;
	y2: number;
	series: string;
	value: number;
	filled: boolean;
};

const revenueCells: RevenueCell[] = monthlyRevenue.flatMap((row, index) => {
	const center = index + 0.5;
	return revenueSeries.flatMap((key) => {
		const value = row[key];
		const filled = Math.round(value / REVENUE_PER_CELL);
		const [x1, x2] =
			key === "previous"
				? [center - REVENUE_COLUMN, center - REVENUE_GAP]
				: [center + REVENUE_GAP, center + REVENUE_COLUMN];
		return Array.from({ length: REVENUE_CELLS }, (_, level) => ({
			kind: "cell" as const,
			key: `${row.month}-${key}-${level}`,
			month: row.month,
			center,
			x1,
			x2,
			y1: level * REVENUE_PER_CELL,
			y2: (level + 1) * REVENUE_PER_CELL,
			series: revenueConfig[key].label,
			value,
			filled: level < filled,
		}));
	});
});

const revenueMonthIndex = monthlyRevenue.findIndex(
	(row) => row.month === "Jul",
);
const revenueAnnotation = [
	{
		x: revenueMonthIndex + 0.5,
		y1: revenueTop + REVENUE_PER_CELL * 0.25,
		y2: revenueTop + REVENUE_PER_CELL * 1.1,
		label: "New enterprise plan",
	},
];

const revenueDefinition = defineChart({
	marks: [
		rect(
			revenueCells.filter((cell) => !cell.filled),
			{
				key: "key",
				x: "center",
				x1: "x1",
				x2: "x2",
				y1: "y1",
				y2: "y2",
				fill: "var(--muted)",
				inset: 1.5,
				radius: 3,
			},
		),
		rect(
			revenueCells.filter((cell) => cell.filled),
			{
				key: "key",
				x: "center",
				x1: "x1",
				x2: "x2",
				y1: "y1",
				y2: "y2",
				color: "series",
				inset: 1.5,
				radius: 3,
			},
		),
		link(revenueAnnotation, {
			x1: "x",
			x2: "x",
			y1: "y1",
			y2: "y2",
			stroke: "var(--muted-foreground)",
			strokeOpacity: 0.6,
			strokeDasharray: "3 3",
		}),
		text(revenueAnnotation, {
			x: "x",
			y: "y2",
			text: "label",
			dy: -8,
			fill: "var(--foreground)",
			fontSize: 12,
			fontWeight: 500,
		}),
	],
	scales: {
		x: {
			scale: () => scaleLinear().domain([0, monthlyRevenue.length]),
			grid: false,
			axis: {
				line: false,
				ticks: {
					values: monthlyRevenue.map((_, index) => index + 0.5),
					format: (value: number) =>
						monthlyRevenue[Math.floor(value)]?.month ?? "",
					line: false,
					padding: 8,
				},
			},
		},
		y: {
			scale: () => scaleLinear().domain([0, revenueTop + REVENUE_PER_CELL * 2]),
			grid: false,
			axis: {
				line: false,
				ticks: {
					values: [0, 30_000, 60_000, 90_000, 120_000, 150_000],
					format: (value: number) => (value === 0 ? "$0" : `$${value / 1000}k`),
					line: false,
					padding: 10,
				},
			},
		},
	},
	color: { domain: revenueSeries.map((key) => revenueConfig[key].label) },
	theme: { ...gridTheme, focusRing: { radius: 3, strokeWidth: 2 } },
	focus: "group-x",
	tooltip: chartTooltip,
});

const revenueColorOf = new Map(
	revenueSeries.map((key) => [
		revenueConfig[key].label,
		revenueConfig[key].color,
	]),
);

function RevenueTooltip({ points }: { points: readonly ChartPoint[] }) {
	const focused = points
		.map((point) => point.datum as Partial<RevenueCell>)
		.find((datum) => datum.kind === "cell");
	const row = monthlyRevenue.find((item) => item.month === focused?.month);
	if (!row || !points[0]) return null;
	const rows = [...revenueSeries].reverse().map((key) => ({
		...points[0],
		key,
		datum: { series: revenueConfig[key].label, value: row[key] },
	})) as readonly ChartPoint[];
	return (
		<TsTooltipBody
			points={rows}
			title={row.month}
			format={(value) => money.format(value)}
			colorOf={(label) => revenueColorOf.get(label)}
		/>
	);
}

function RevenueLegend() {
	return (
		<ul className="flex items-center gap-4 text-xs text-muted-foreground">
			<li className="flex items-center gap-1.5">
				<span
					aria-hidden="true"
					className="h-2.5 w-0.75 rounded-full bg-chart-1"
				/>
				This year
			</li>
			<li className="flex items-center gap-1.5">
				<span
					aria-hidden="true"
					className="h-2.5 w-0.75 rounded-full bg-chart-1/25"
				/>
				Last year
			</li>
		</ul>
	);
}

export function RevenueOverview() {
	return (
		<Panel
			title="Revenue overview"
			description="Monthly revenue compared with the previous year"
			action={
				<PeriodSelect
					label="Revenue period"
					items={["Monthly", "Quarterly"]}
					defaultKey="Monthly"
				/>
			}
		>
			<div className="-mx-4 overflow-x-auto px-4 sm:-mx-5 sm:px-5">
				<Chart
					definition={revenueDefinition}
					ariaLabel="Monthly revenue this year compared with last year"
					height={220}
					className="w-full min-w-[34rem] text-xs text-muted-foreground tabular-nums"
					style={paletteStyle(revenueSeries, revenueConfig)}
					renderTooltipBody={({ points }) => (
						<RevenueTooltip points={points as readonly ChartPoint[]} />
					)}
				/>
			</div>
			<div className="mt-3 flex justify-center">
				<RevenueLegend />
			</div>
		</Panel>
	);
}

// --------------------------------------------------------------- lead sources

const sourceConfig = Object.fromEntries(
	leadSources.map((s, i) => [
		s.source,
		{ label: s.source, color: `var(--chart-${i + 1})` },
	]),
) satisfies TsChartConfig;

export function LeadSources() {
	return (
		<Panel
			title="Lead sources"
			description="Where this month's leads came from"
		>
			<div className="min-h-[180px]">
				<TsPieChart
					data={leadSources}
					name="source"
					value="leads"
					config={sourceConfig}
					ariaLabel="New leads by source"
					legend="side"
					centerLabel="leads"
					height={180}
					valueFormat={(v) => numberFormat.format(v)}
				/>
			</div>
		</Panel>
	);
}

// ---------------------------------------------------------------- deal growth

const dealSeries = ["deals"] as const;
const dealConfig = {
	deals: { label: "Deals created", color: "var(--chart-2)" },
} satisfies TsChartConfig;

export function DealGrowth() {
	return (
		<Panel
			title="Deal growth"
			action={
				<PeriodSelect
					label="Deal period"
					items={["Last 6 months", "Last 12 months"]}
					defaultKey="Last 6 months"
				/>
			}
		>
			<div className="min-h-[200px]">
				<TsLineChart
					data={dealsCreated}
					index="month"
					series={dealSeries}
					config={dealConfig}
					ariaLabel="Deals created per month"
					points
					legend={false}
					height={200}
				/>
			</div>
		</Panel>
	);
}

// ---------------------------------------------------------------- revenue won

const wonSeries = ["won"] as const;
const wonConfig = {
	won: { label: "Revenue won", color: "var(--chart-1)" },
} satisfies TsChartConfig;

export function RevenueWon() {
	return (
		<Panel
			title="Revenue won"
			action={
				<PeriodSelect
					label="Revenue won period"
					items={["Last 30 days", "Last 90 days"]}
					defaultKey="Last 30 days"
				/>
			}
			bodyClassName="pt-3"
		>
			<p className="flex items-baseline gap-2">
				<span className="text-3xl font-medium tracking-tight text-title-foreground tabular-nums">
					{money.format(revenueWon)}
				</span>
				<span className="inline-flex items-center gap-0.5 text-sm font-medium text-success-text tabular-nums">
					<span aria-hidden="true" className="iconify ph--arrow-up size-3.5" />
					15%
				</span>
			</p>
			<p className="mt-0.5 text-sm text-muted-foreground">vs last 30 days</p>
			<TsAreaChart
				data={dailyWon}
				index="day"
				series={wonSeries}
				config={wonConfig}
				ariaLabel="Revenue won per day over the last 30 days"
				stacked={false}
				legend={false}
				height={150}
				yFormat={(v) => compactMoney.format(v)}
				className="mt-4"
			/>
		</Panel>
	);
}
