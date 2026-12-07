"use client";

import { barX, barY, defineChart, group, stack, text } from "@tanstack/charts";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { useMemo } from "react";
import {
	barGradients,
	barStroke,
	categoryAxis,
	chartTooltip,
	compact,
	focusBand,
	gridTheme,
	paleBarGradients,
	seriesLabels,
	type TsChartConfig,
	type TsChartDelta,
	TsChartFrame,
	type TsChartRow,
	TsChartShell,
	TsLegend,
	toRows,
	useChartId,
	valueAxis,
} from "@/components/jk/ts-chart";
import { cx } from "@/lib/utils";

interface TsBarChartProps<T extends Record<string, unknown>> {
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
	/** `grouped` places series side by side, `stacked` on top of each other. */
	layout?: "grouped" | "stacked";
	/** `horizontal` couche les barres : utile pour un classement. */
	orientation?: "vertical" | "horizontal";
	/**
	 * La categorie mise en avant (sa valeur d'`index`) : elle garde sa couleur,
	 * les autres passent en teinte pale.
	 */
	highlight?: string;
	/** Les N dernieres categories sont une prevision : barre pale, contour en pointilles. */
	forecast?: number;
	/** Affiche la valeur au bout de chaque barre (barres horizontales). */
	valueLabels?: boolean;
	/** Epaisseur maximale d'une barre, en pixels : a reduire pour une serie dense. */
	barMaxThickness?: number;
	/** Rayon des coins de chaque barre. */
	barRadius?: number;
	/** Espace entre les segments empiles, de la couleur de la carte. */
	segmentGap?: number;
	/** Barres unies, sans degrade, contour ni coins arrondis. */
	flatBars?: boolean;
	/** Grille en traits pleins au lieu des pointilles. */
	solidGrid?: boolean;
	/** En pixels ; `"auto"` laisse la hauteur a `chartClassName`. */
	height?: number | "auto";
	legend?: boolean;
	yFormat?: (value: number) => string;
	/** Format des valeurs de l'axe ; `yFormat` par defaut. */
	axisFormat?: (value: number) => string;
	/** Format des valeurs de l'infobulle ; `yFormat` par defaut. */
	tooltipFormat?: (value: number) => string;
	/** Titre de l'infobulle d'apres la categorie survolee. */
	tooltipTitle?: string | ((category: string) => string);
	/** `breakdown` detaille un total : carte plus large, pastilles carrees. */
	tooltipVariant?: "default" | "breakdown";
	/** Classes du graphique lui-meme ; `className` vise la carte. */
	chartClassName?: string;
	className?: string;
}

const TsBarChart = <T extends Record<string, unknown>>({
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
	layout = "grouped",
	orientation = "vertical",
	highlight,
	forecast = 0,
	valueLabels = false,
	barMaxThickness,
	barRadius,
	segmentGap = 0,
	flatBars = false,
	solidGrid = false,
	height = 280,
	legend = series.length > 1,
	yFormat = (v) => compact.format(v),
	axisFormat = yFormat,
	tooltipFormat = yFormat,
	tooltipTitle,
	tooltipVariant,
	chartClassName,
	className,
}: TsBarChartProps<T>) => {
	const id = useChartId();

	const definition = useMemo(() => {
		const rows = toRows(data, index, series, config);
		const labels = seriesLabels(series, config);
		const categories = data.map((row) => String(row[index]));
		const forecastFrom = categories.length - forecast;
		const isForecast = (row: TsChartRow) =>
			forecast > 0 && categories.indexOf(row.x) >= forecastFrom;
		const isPale = (row: TsChartRow) =>
			(highlight !== undefined && row.x !== highlight) || isForecast(row);
		const slot = (row: TsChartRow) => labels.indexOf(row.series);

		const horizontal = orientation === "horizontal";
		// l'ecart est un contour de la couleur de la carte : sans objet hors pile
		const gap = layout === "stacked" ? segmentGap : 0;
		const paint = {
			color: "series" as const,
			fill: (row: TsChartRow) =>
				flatBars && !isPale(row)
					? `var(--ts-chart-${slot(row) + 1})`
					: `url(#${id}-${isPale(row) ? "pale" : "bar"}-${slot(row)})`,
			fillOpacity: 1,
			stroke: (row: TsChartRow) => {
				if (gap > 0) return "var(--card)";
				if (flatBars && !isForecast(row)) return "none";
				return isPale(row)
					? `color-mix(in oklab, var(--ts-chart-${slot(row) + 1}) 45%, transparent)`
					: barStroke(slot(row));
			},
			strokeWidth: gap > 0 ? gap : 1,
			strokeDasharray: (row: TsChartRow) =>
				isForecast(row) && gap === 0 ? "3 3" : "none",
			radius: barRadius ?? (flatBars ? 0 : horizontal ? 5 : 6),
			maxThickness: barMaxThickness ?? (horizontal ? 20 : 28),
			states: [
				{
					when: { focus: "unmatched" as const },
					style: { opacity: 0.45 },
					transition: { type: "tween" as const, duration: 140 },
				},
			],
			...(layout === "grouped" && series.length > 1
				? { layout: group({ padding: 0.12 }) }
				: layout === "stacked"
					? { layout: stack({ order: labels }) }
					: {}),
		};

		const marks = horizontal
			? [
					focusBand(rows, "horizontal"),
					barX(rows, { y: "x", x: "value", ...paint }),
					...(valueLabels
						? [
								text(rows, {
									key: (row: TsChartRow) => `${row.series}:${row.x}`,
									y: "x",
									x: "value",
									text: (row: TsChartRow) => yFormat(row.value),
									anchor: "start" as const,
									dx: 8,
									fill: "var(--foreground)",
									fontSize: 12,
								}),
							]
						: []),
				]
			: [focusBand(rows), barY(rows, { x: "x", y: "value", ...paint })];

		const band = {
			scale: () => scaleBand<string>().domain(categories).padding(0.32),
			...categoryAxis,
		};
		const linear = {
			scale: scaleLinear,
			...valueAxis(axisFormat),
			...(solidGrid && {
				grid: { stroke: "var(--border-strong)", strokeOpacity: 0.7 },
			}),
		};

		return defineChart({
			marks,
			scales: horizontal
				? {
						y: band,
						x: {
							...linear,
							grid: valueLabels ? false : linear.grid,
							axis: valueLabels ? false : linear.axis,
						},
					}
				: { x: band, y: linear },
			color: { domain: labels },
			gradients: [
				...(flatBars ? [] : barGradients(id, labels.length, orientation)),
				...paleBarGradients(id, labels.length),
			],
			theme: { ...gridTheme, focusRing: false },
			focus: horizontal ? "group-y" : "group-x",
			svgAnimation: true,
			tooltip: chartTooltip,
			...(horizontal && valueLabels ? { margin: { right: 48 } } : {}),
		});
	}, [
		data,
		index,
		series,
		config,
		layout,
		orientation,
		highlight,
		forecast,
		valueLabels,
		barMaxThickness,
		barRadius,
		segmentGap,
		flatBars,
		solidGrid,
		yFormat,
		axisFormat,
		id,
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
				valueFormat={tooltipFormat}
				tooltipTitle={tooltipTitle}
				tooltipVariant={tooltipVariant}
				className={cx("w-full", chartClassName)}
			/>
		</TsChartShell>
	);
};

export type { TsBarChartProps };
export { TsBarChart };
