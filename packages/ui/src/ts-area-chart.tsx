"use client";

import { areaY, defineChart, lineY, stack } from "@tanstack/charts";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { scalePoint } from "@tanstack/charts/scales/point";
import { useMemo } from "react";
import {
	annotationMarks,
	areaGradients,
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
	type TsChartRow,
	TsChartShell,
	TsLegend,
	toRows,
	useChartId,
	valueAxis,
} from "@/components/jk/ts-chart";

interface TsAreaChartProps<T extends Record<string, unknown>> {
	data: readonly T[];
	index: keyof T & string;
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
	/** Stack the series (parts of a total) instead of overlaying them. */
	stacked?: boolean;
	/** `smooth` (default), `linear` or `step`. */
	curve?: TsChartCurve;
	/** Markers on the x axis: a dashed rule and a label. */
	annotations?: readonly TsChartAnnotation[];
	yFormat?: (value: number) => string;
	className?: string;
}

const TsAreaChart = <T extends Record<string, unknown>>({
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
	stacked = true,
	curve = "smooth",
	annotations = [],
	yFormat = (v) => compact.format(v),
	className,
}: TsAreaChartProps<T>) => {
	const id = useChartId();

	const definition = useMemo(() => {
		const rows = toRows(data, index, series, config);
		const labels = seriesLabels(series, config);
		const slot = (row: TsChartRow) => labels.indexOf(row.series);
		const layout = stacked ? stack({ order: labels }) : undefined;
		const top = stacked
			? Math.max(
					...data.map((row) =>
						series.reduce((sum, key) => sum + Number(row[key] ?? 0), 0),
					),
				)
			: Math.max(...rows.map((row) => row.value));

		return defineChart({
			marks: [
				focusRule(rows),
				// Empilees, les aires sont des parts d'un total : un aplat doux.
				// Superposees, un lavis qui s'efface vers le bas, sous une ligne nette.
				areaY(rows, {
					x: "x",
					y: "value",
					color: "series",
					curve: chartCurve(curve),
					layout,
					fill: stacked
						? undefined
						: (row: TsChartRow) => `url(#${id}-area-${slot(row)})`,
					fillOpacity: stacked ? 0.55 : 1,
					...(stacked
						? {
								stroke: (row: TsChartRow) => `var(--ts-chart-${slot(row) + 1})`,
								strokeWidth: 1.5,
							}
						: {}),
				}),
				...(stacked
					? []
					: [
							lineY(rows, {
								x: "x",
								y: "value",
								color: "series",
								curve: chartCurve(curve),
								strokeWidth: 2,
							}),
						]),
				...annotationMarks(annotations, rows, labels[0], top),
			],
			scales: {
				x: { scale: () => scalePoint<string>().padding(0), ...categoryAxis },
				y: { scale: scaleLinear, ...valueAxis(yFormat) },
			},
			color: { domain: labels },
			gradients: areaGradients(id, labels.length),
			theme: { ...gridTheme, focusRing: { radius: 4, strokeWidth: 2 } },
			focus: "group-x",
			svgAnimation: true,
			tooltip: chartTooltip,
		});
	}, [data, index, series, config, stacked, curve, annotations, yFormat, id]);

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

export type { TsAreaChartProps };
export { TsAreaChart };
