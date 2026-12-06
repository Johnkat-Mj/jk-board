import { defineChart, dot, lineY } from "@tanstack/charts";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { scalePoint } from "@tanstack/charts/scales/point";
import {
	categoryAxis,
	chartCurve,
	chartTooltip,
	focusRule,
	gridTheme,
	seriesLabels,
	type TsChartConfig,
	TsChartFrame,
	TsLegend,
	type TsChartRow,
	valueAxis,
} from "#/components/jk/ts-chart";
import { axisMoney, cumulative, money } from "#/data/sales";

/*
 * Les graphiques sont composes a partir des helpers jk `ts-chart` plutot que
 * de `TsLineChart` : la courbe du trimestre en cours s'arrete a la derniere
 * semaine ecoulee (pas de zeros apres), et l'objectif est une droite en
 * pointilles, pas une serie comme les autres.
 */

// ------------------------------------------------------- revenue cumulative

const cumulativeSeries = ["current", "previous", "target"] as const;
const cumulativeConfig = {
	current: { label: "Q4 2026", color: "var(--chart-1)" },
	previous: { label: "Q3", color: "var(--chart-2)" },
	target: { label: "Target", color: "var(--border-strong)" },
} satisfies TsChartConfig;

const cumulativeLabels = seriesLabels(cumulativeSeries, cumulativeConfig);

const rowsOf = (key: (typeof cumulativeSeries)[number]): TsChartRow[] =>
	cumulative.flatMap((week) => {
		const value = week[key];
		return value === null
			? []
			: [{ x: week.week, series: cumulativeConfig[key].label, value }];
	});

const targetRows = rowsOf("target");
const previousRows = rowsOf("previous");
const currentRows = rowsOf("current");
const lastPoint = currentRows.slice(-1);

const cumulativeDefinition = defineChart({
	marks: [
		focusRule(targetRows),
		lineY(targetRows, {
			x: "x",
			y: "value",
			color: "series",
			curve: chartCurve("linear"),
			strokeWidth: 1.5,
			strokeDasharray: "4 4",
		}),
		lineY(previousRows, {
			x: "x",
			y: "value",
			color: "series",
			curve: chartCurve("linear"),
			strokeWidth: 1.75,
		}),
		lineY(currentRows, {
			x: "x",
			y: "value",
			color: "series",
			curve: chartCurve("linear"),
			strokeWidth: 2.25,
		}),
		dot(lastPoint, {
			x: "x",
			y: "value",
			r: 4,
			fill: "var(--card)",
			stroke: "var(--ts-chart-1)",
			strokeWidth: 2,
		}),
	],
	scales: {
		x: { scale: () => scalePoint<string>().padding(0.1), ...categoryAxis },
		y: { scale: scaleLinear, ...valueAxis(axisMoney) },
	},
	color: { domain: cumulativeLabels },
	theme: { ...gridTheme, focusRing: { radius: 4, strokeWidth: 2 } },
	focus: "group-x",
	svgAnimation: true,
	tooltip: chartTooltip,
});

/** Chiffre d'affaires cumule : T4 en cours, T3 et objectif. */
export function CumulativeRevenueChart() {
	return (
		<div className="flex flex-col gap-4">
			<TsLegend series={cumulativeSeries} config={cumulativeConfig} />
			<TsChartFrame
				definition={cumulativeDefinition}
				series={cumulativeSeries}
				config={cumulativeConfig}
				ariaLabel="Cumulative revenue won per week, Q4 2026 compared with Q3 and the target"
				height={250}
				valueFormat={money}
				className="w-full"
			/>
		</div>
	);
}

// ---------------------------------------------------------------- sparkline

/**
 * Une courbe de tendance sans axe ni infobulle, en gris : elle donne la forme,
 * le chiffre et la variation sont dans la carte.
 */
export function Sparkline({
	data,
	label,
}: {
	data: readonly number[];
	label: string;
}) {
	const rows = data.map((value, index) => ({
		x: String(index),
		series: label,
		value,
	}));
	const definition = defineChart({
		marks: [
			lineY(rows, {
				x: "x",
				y: "value",
				stroke: "var(--border-strong)",
				curve: chartCurve("linear"),
				strokeWidth: 1.5,
			}),
		],
		scales: {
			x: { scale: scalePoint, axis: false },
			// Du minimum au maximum : la forme compte, pas le zero.
			y: {
				scale: scaleLinear().domain([Math.min(...data), Math.max(...data)]),
				axis: false,
			},
		},
		guides: false,
		margin: 2,
		pointer: false,
		keyboard: false,
		tooltip: false,
	});
	return (
		<TsChartFrame
			definition={definition}
			series={[label]}
			ariaLabel={label}
			height={28}
			className="w-full"
		/>
	);
}
