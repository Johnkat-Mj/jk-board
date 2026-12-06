"use client";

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
									style: { opacity: 0.35 },
									transition: { type: "tween", duration: 140 },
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
				className="w-full"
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
