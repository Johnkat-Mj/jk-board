"use client";

import { defineChart, lineY } from "@tanstack/charts";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { scalePoint } from "@tanstack/charts/scales/point";
import { useMemo } from "react";
import {
	annotationMarks,
	categoryAxis,
	chartCurve,
	chartTooltip,
	compact,
	focusRule,
	gridTheme,
	seriesLabels,
	type TsChartAnnotation,
	type TsChartConfig,
	type TsChartCurve,
	type TsChartDelta,
	TsChartFrame,
	TsChartShell,
	TsLegend,
	toRows,
	valueAxis,
} from "@/components/jk/ts-chart";

interface TsLineChartProps<T extends Record<string, unknown>> {
	data: readonly T[];
	/** Key of the x axis (a category or a label). */
	index: keyof T & string;
	/** Keys of the numeric series, one line each. */
	series: readonly string[];
	config?: TsChartConfig;
	ariaLabel: string;
	title?: string;
	description?: string;
	/** Le chiffre principal de la carte, deja formate. */
	value?: React.ReactNode;
	delta?: TsChartDelta;
	action?: React.ReactNode;
	height?: number;
	legend?: boolean;
	/** `smooth` (default), `linear` or `step`. */
	curve?: TsChartCurve;
	/** Dots on every point. */
	points?: boolean;
	/**
	 * Series drawn as a comparison: a dashed, quieter line (the previous
	 * period, a target).
	 */
	compare?: readonly string[];
	/** Markers on the x axis: a dashed rule and a label. */
	annotations?: readonly TsChartAnnotation[];
	yFormat?: (value: number) => string;
	className?: string;
}

const TsLineChart = <T extends Record<string, unknown>>({
	data,
	index,
	series,
	config,
	ariaLabel,
	title,
	description,
	value,
	delta,
	action,
	height = 280,
	legend = series.length > 1,
	curve = "smooth",
	points = false,
	compare = [],
	annotations = [],
	yFormat = (v) => compact.format(v),
	className,
}: TsLineChartProps<T>) => {
	const definition = useMemo(() => {
		const rows = toRows(data, index, series, config);
		const labels = seriesLabels(series, config);
		const compared = new Set(seriesLabels(compare, config));
		const main = rows.filter((row) => !compared.has(row.series));
		const ghost = rows.filter((row) => compared.has(row.series));
		const top = Math.max(...rows.map((row) => row.value));
		const lead = labels.find((label) => !compared.has(label));

		return defineChart({
			marks: [
				focusRule(main),
				...(ghost.length
					? [
							lineY(ghost, {
								x: "x",
								y: "value",
								color: "series",
								curve: chartCurve(curve),
								strokeWidth: 1.75,
								strokeOpacity: 0.7,
								strokeDasharray: "4 4",
							}),
						]
					: []),
				lineY(main, {
					x: "x",
					y: "value",
					color: "series",
					curve: chartCurve(curve),
					points,
					strokeWidth: 2,
				}),
				...annotationMarks(annotations, main, lead, top),
			],
			scales: {
				x: { scale: () => scalePoint<string>().padding(0.1), ...categoryAxis },
				y: { scale: scaleLinear, ...valueAxis(yFormat) },
			},
			color: { domain: labels },
			theme: { ...gridTheme, focusRing: { radius: 4, strokeWidth: 2 } },
			focus: "group-x",
			svgAnimation: true,
			tooltip: chartTooltip,
		});
	}, [
		data,
		index,
		series,
		config,
		curve,
		points,
		compare,
		annotations,
		yFormat,
	]);

	return (
		<TsChartShell
			title={title}
			description={description}
			value={value}
			delta={delta}
			action={action}
			className={className}
			legend={legend ? <TsLegend series={series} config={config} /> : undefined}
		>
			<TsChartFrame
				definition={definition}
				series={series}
				config={config}
				ariaLabel={ariaLabel}
				height={height}
				valueFormat={yFormat}
				className="w-full"
			/>
		</TsChartShell>
	);
};

export type { TsLineChartProps };
export { TsLineChart };
