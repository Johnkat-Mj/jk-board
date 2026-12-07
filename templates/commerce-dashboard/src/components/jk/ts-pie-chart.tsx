"use client";

import type { ChartFocusStrategy } from "@tanstack/charts";
import { defineChart } from "@tanstack/charts";
import { pie, polar, radialArc } from "@tanstack/charts/polar";
import { useMemo } from "react";
import {
	chartTooltip,
	compact,
	type TsChartConfig,
	type TsChartDelta,
	TsChartFrame,
	TsChartShell,
	TsLegend,
} from "@/components/jk/ts-chart";
import { cx } from "@/lib/utils";

const TURN = Math.PI * 2;

/**
 * La part visee d'apres l'angle du pointeur, et non son trace exact : l'espace
 * entre deux parts revient a la plus proche. Sans cela, le traverser perdait la
 * cible, et l'infobulle disparaissait avant de se reconstruire plus loin.
 */
const sliceFocus = <T extends { startAngle: number; endAngle: number }>(
	hole: number,
): ChartFocusStrategy<T, number, number> => ({
	resolve(points, { x, y }) {
		const [first] = points;
		if (!first) return [];
		// un point porte l'angle (xValue) et le rayon (yValue) du milieu de sa part
		const angle = first.xValue;
		const middle = first.yValue;
		const dx = x - (first.x - middle * Math.sin(angle));
		const dy = y - (first.y + middle * Math.cos(angle));
		const distance = Math.hypot(dx, dy);
		const outer = (2 * middle) / (1 + hole);
		if (distance > outer + 4 || distance < outer * hole - 4) return [];

		const pointer = (Math.atan2(dx, -dy) + TURN) % TURN;
		let nearest = first;
		let shortest = Number.POSITIVE_INFINITY;
		for (const point of points) {
			const size = point.datum.endAngle - point.datum.startAngle;
			const offset = Math.abs(pointer - point.xValue);
			const gap = Math.min(offset, TURN - offset) - size / 2;
			if (size > 0 && gap < shortest) {
				nearest = point;
				shortest = gap;
			}
		}
		return [nearest];
	},
	group: (_points, { point }) => [point],
	navigation: (points) => points,
});

interface TsPieChartProps<T extends Record<string, unknown>> {
	data: readonly T[];
	/** Key of the slice name. */
	name: keyof T & string;
	/** Key of the slice value. */
	value: keyof T & string;
	config?: TsChartConfig;
	ariaLabel: string;
	title?: string;
	description?: string;
	delta?: TsChartDelta;
	action?: React.ReactNode;
	height?: number;
	/**
	 * `side` lists every slice with its value and share next to the chart,
	 * `bottom` a compact legend under it, `false` none. `true` means `side`.
	 */
	legend?: boolean | "side" | "bottom";
	/** Share of the radius left empty: 0 is a pie, about 0.6 a donut. */
	hole?: number;
	/** Text in the hole, under the total. Without it, the hole stays empty. */
	centerLabel?: string;
	valueFormat?: (value: number) => string;
	className?: string;
}

const TsPieChart = <T extends Record<string, unknown>>({
	data,
	name,
	value,
	config,
	ariaLabel,
	title,
	description,
	delta,
	action,
	height = 220,
	legend: legendProp = "side",
	hole = 0.64,
	centerLabel,
	valueFormat = (v) => compact.format(v),
	className,
}: TsPieChartProps<T>) => {
	const keys = useMemo(
		() => data.map((row) => String(row[name])),
		[data, name],
	);
	const values = useMemo(
		() => data.map((row) => Number(row[value] ?? 0)),
		[data, value],
	);
	const total = values.reduce((sum, v) => sum + v, 0);
	const legend = legendProp === true ? "side" : legendProp;

	const definition = useMemo(() => {
		const slices = pie(
			data.map((row) => ({
				name: config?.[String(row[name])]?.label ?? String(row[name]),
				value: Number(row[value] ?? 0),
			})),
			{ value: "value", gapAngle: hole > 0 ? 0.035 : 0.02 },
		);
		const labels = slices.map((slice) => String(slice.name));
		return defineChart({
			marks: [
				polar({
					inset: 4,
					radiusRatio: 0.96,
					marks: [
						radialArc(slices, {
							innerRadius: ({ radius }: { radius: number }) => radius * hole,
							cornerRadius: 4,
							color: "name",
							key: "name",
							states: [
								{
									when: { focus: "unmatched" },
									// le fondu est en CSS, voir `className` du cadre
									style: { opacity: 0.35 },
								},
							],
						}),
					],
					scales: { angle: null, radius: null },
				}),
			],
			scales: { x: null, y: null },
			theme: { focusRing: false },
			color: { domain: labels },
			focus: sliceFocus<(typeof slices)[number]>(hole),
			tooltip: chartTooltip,
		});
	}, [data, name, value, config, hole]);

	const shares = values.map((v) =>
		total > 0 ? `${Math.round((v / total) * 100)}%` : "0%",
	);

	const chart = (
		<div className="relative shrink-0" style={{ width: height, height }}>
			<TsChartFrame
				definition={definition}
				series={keys}
				config={config}
				ariaLabel={ariaLabel}
				height={height}
				valueFormat={valueFormat}
				className="w-full [&_path]:transition-opacity [&_path]:duration-250 [&_path]:ease-out motion-reduce:[&_path]:transition-none"
			/>
			{centerLabel && hole > 0 && (
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
				>
					<span className="text-xl leading-none font-medium tabular-nums text-title-foreground">
						{valueFormat(total)}
					</span>
					<span className="mt-1 text-xs text-muted-foreground">
						{centerLabel}
					</span>
				</div>
			)}
		</div>
	);

	return (
		<TsChartShell
			title={title}
			description={description}
			delta={delta}
			action={action}
			className={className}
		>
			{/* La legende passe a cote du graphique quand la carte, et non la page, est assez large. */}
			<div className="@container">
				<div
					className={cx(
						"flex flex-col items-center gap-6",
						legend === "side" && "@md:flex-row",
					)}
				>
					{chart}
					{legend === "side" && (
						<TsLegend
							series={keys}
							config={config}
							className="w-full flex-1"
							values={values.map((v, i) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: une valeur par part, dans l'ordre
								<span key={i}>
									{valueFormat(v)}
									<span className="ml-2 inline-block w-9 text-right font-normal text-muted-foreground">
										{shares[i]}
									</span>
								</span>
							))}
						/>
					)}
					{legend === "bottom" && (
						<TsLegend
							series={keys}
							config={config}
							className="justify-center"
						/>
					)}
				</div>
			</div>
		</TsChartShell>
	);
};

export type { TsPieChartProps };
export { TsPieChart };
