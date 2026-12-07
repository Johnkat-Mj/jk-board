"use client";

import type { ChartGradient, ChartPoint } from "@tanstack/charts";
import { bandX, bandY, dot, ruleX, text, whenFocused } from "@tanstack/charts";
import { d3Curve } from "@tanstack/charts/d3/shape";
import { Chart } from "@tanstack/charts/react/tooltip";
import { tooltip } from "@tanstack/charts/tooltip";
import { curveLinear, curveMonotoneX, curveStepAfter } from "d3-shape";
import type { ComponentProps, ReactNode } from "react";
import { useId } from "react";
import { cx } from "@/lib/utils";

/** Label and color of one series. Without `color`, the theme's `--chart-n` is used. */
export type TsChartConfig = Record<string, { label?: string; color?: string }>;

export type TsChartRow = { x: string; series: string; value: number };

/**
 * Wide rows (`{ month, desktop, mobile }`) -> the long rows TanStack Charts
 * expects (one row per point and series). Keeps the series order, which is what
 * ties a series to its palette slot.
 */
export const toRows = <T extends Record<string, unknown>>(
	data: readonly T[],
	index: keyof T & string,
	series: readonly string[],
	config?: TsChartConfig,
): TsChartRow[] =>
	data.flatMap((row) =>
		series.map((key) => ({
			x: String(row[index]),
			series: config?.[key]?.label ?? key,
			value: Number(row[key] ?? 0),
		})),
	);

export const seriesLabels = (
	series: readonly string[],
	config?: TsChartConfig,
) => series.map((key) => config?.[key]?.label ?? key);

/** Couleur d'une serie : celle de la config, sinon le palier `--chart-n` du theme. */
export const seriesColor = (
	index: number,
	key: string,
	config?: TsChartConfig,
) => config?.[key]?.color ?? `var(--chart-${(index % 5) + 1})`;

/**
 * TanStack Charts reads its palette from `--ts-chart-1..n` and paints axes and
 * grids with `currentColor`. Pointing the former at the jk-board chart tokens is
 * what makes every chart follow the theme, light and dark, with no JS.
 */
export const paletteStyle = (
	series: readonly string[],
	config?: TsChartConfig,
): React.CSSProperties => {
	const style: Record<string, string> = {};
	series.forEach((key, index) => {
		style[`--ts-chart-${index + 1}`] = seriesColor(index, key, config);
	});
	return style as React.CSSProperties;
};

export const compact = new Intl.NumberFormat("en-US", {
	notation: "compact",
	maximumFractionDigits: 1,
});

/* -------------------------------------------------------------------------- */
/* Finition commune                                                           */
/* -------------------------------------------------------------------------- */

/**
 * Le theme des guides : une grille en pointilles a peine visible, les libelles
 * en texte attenue. La ligne de base reste pleine (voir `xAxis`).
 */
export const gridTheme = {
	grid: "var(--border)",
	foreground: "var(--foreground)",
	muted: "var(--muted-foreground)",
};

const gridLine = {
	stroke: "var(--border-strong)",
	strokeOpacity: 0.7,
	strokeDasharray: "3 4",
};

/** Axe des valeurs : pointilles, pas de trait d'axe ni de taquets, chiffres compacts. */
export const valueAxis = (format: (value: number) => string) => ({
	nice: true,
	grid: gridLine,
	axis: {
		line: false,
		ticks: { line: false as const, padding: 8, format, count: 4 },
	},
});

/** Axe des categories : une ligne de base pleine, pas de taquets. */
export const categoryAxis = {
	axis: {
		line: { stroke: "var(--border-strong)", strokeOpacity: 1 },
		ticks: { line: false as const, padding: 8 },
		// Sur un axe dense, des libelles sautent plutot que de se chevaucher.
		tickLabels: { thin: { minGap: 12 } },
	},
};

/** La forme d'une courbe : lissee (par defaut), droite, ou en escalier. */
export type TsChartCurve = "smooth" | "linear" | "step";

export const chartCurve = (curve: TsChartCurve) =>
	d3Curve(
		curve === "smooth"
			? curveMonotoneX
			: curve === "step"
				? curveStepAfter
				: curveLinear,
	);

/** Un repere sur l'axe des categories : un trait en pointilles et un libelle. */
export type TsChartAnnotation = { x: string; label: string };

/**
 * Les marques d'un repere : un trait vertical en pointilles, un point sur la
 * serie principale et un libelle en haut du trait. Partage avec l'aire.
 */
export const annotationMarks = (
	annotations: readonly TsChartAnnotation[],
	rows: readonly TsChartRow[],
	lead: string | undefined,
	top: number,
) => {
	if (annotations.length === 0) return [];
	const anchors = annotations.map((note) => ({
		...note,
		// la cle : deux reperes peuvent tomber sur la meme categorie
		id: `${note.x}:${note.label}`,
		value:
			rows.find((row) => row.x === note.x && row.series === lead)?.value ?? 0,
		top,
	}));
	return [
		ruleX(anchors, {
			x: "x",
			stroke: "var(--foreground)",
			strokeOpacity: 0.35,
			strokeDasharray: "3 3",
		}),
		dot(anchors, {
			x: "x",
			y: "value",
			r: 4,
			fill: "var(--card)",
			stroke: "var(--ts-chart-1)",
			strokeWidth: 2,
		}),
		text(anchors, {
			x: "x",
			y: "top",
			text: "label",
			anchor: "start",
			dx: 6,
			dy: -4,
			fill: "var(--foreground)",
			fontSize: 12,
			fontWeight: 500,
		}),
	];
};

/**
 * L'infobulle de tous les graphiques, reglee sur celle des graphiques Recharts :
 * elle suit le pointeur a 12px et change de cote pres des bords. TanStack la
 * place par `left`/`top` sans transition (le moteur SVG par defaut n'anime pas
 * l'infobulle) ; une transition CSS de 400ms, la duree de Recharts, la fait
 * glisser derriere le pointeur au lieu de sauter. Coupee si l'utilisateur
 * reduit les animations.
 */
export const chartTooltip = {
	use: tooltip,
	motion: false as const,
	anchor: "pointer" as const,
	placement: ["right", "left", "bottom", "top"] as const,
	offset: 12,
	className:
		"transition-[left,top] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
};

/**
 * Une ligne par categorie : avec plusieurs series, `rows` repete chaque `x`, et
 * le curseur se dessinerait une fois par serie, avec des cles en double.
 */
const onePerCategory = (rows: readonly TsChartRow[]) => [
	...new Map(rows.map((row) => [row.x, row])).values(),
];

/**
 * Le curseur des barres, comme Recharts : une bande pale derriere la categorie
 * survolee. A placer avant les barres, pour qu'elle passe dessous.
 */
export const focusBand = (
	rows: readonly TsChartRow[],
	orientation: "vertical" | "horizontal" = "vertical",
) =>
	orientation === "vertical"
		? whenFocused(
				bandX(onePerCategory(rows), {
					x: "x",
					fill: "var(--muted)",
					fillOpacity: 0.7,
					radius: 6,
				}),
				{ match: "x" },
			)
		: whenFocused(
				bandY(onePerCategory(rows), {
					y: "x",
					fill: "var(--muted)",
					fillOpacity: 0.7,
					radius: 6,
				}),
				{ match: "y" },
			);

/** Le curseur des courbes : un trait vertical d'un pixel sur le point survole. */
export const focusRule = (rows: readonly TsChartRow[]) =>
	whenFocused(
		bandX(onePerCategory(rows), {
			x: "x",
			width: 1,
			fill: "var(--border-strong)",
		}),
		{
			match: "x",
		},
	);

/** Identifiants de ressources SVG propres a une instance de graphique. */
export const useChartId = () => useId().replace(/[^a-zA-Z0-9]/g, "");

/**
 * Le degrade des barres : le haut est 12 % plus clair que la couleur de la
 * serie, ce qui donne du volume sans changer de teinte.
 */
export const barGradients = (
	id: string,
	count: number,
	direction: "vertical" | "horizontal" = "vertical",
): ChartGradient[] =>
	Array.from({ length: count }, (_, index) => {
		const color = `var(--ts-chart-${index + 1})`;
		return {
			id: `${id}-bar-${index}`,
			...(direction === "vertical"
				? { x1: 0, y1: 0, x2: 0, y2: 1 }
				: { x1: 1, y1: 0, x2: 0, y2: 0 }),
			stops: [
				{ offset: 0, color: `color-mix(in oklab, ${color} 88%, white)` },
				{ offset: 1, color },
			],
		};
	});

/**
 * Le degrade d'une barre en retrait (hors mise en avant, prevision) : la meme
 * teinte, a 30 %. Une seule couche de barres suffit, les dispositions groupees
 * et empilees restent justes.
 */
export const paleBarGradients = (id: string, count: number): ChartGradient[] =>
	Array.from({ length: count }, (_, index) => {
		const color = `var(--ts-chart-${index + 1})`;
		return {
			id: `${id}-pale-${index}`,
			x1: 0,
			y1: 0,
			x2: 0,
			y2: 1,
			stops: [
				{ offset: 0, color, opacity: 0.22 },
				{ offset: 1, color, opacity: 0.3 },
			],
		};
	});

/** Le lavis sous une courbe : la couleur de la serie qui s'efface vers le bas. */
export const areaGradients = (
	id: string,
	count: number,
	opacity = 0.22,
): ChartGradient[] =>
	Array.from({ length: count }, (_, index) => {
		const color = `var(--ts-chart-${index + 1})`;
		return {
			id: `${id}-area-${index}`,
			x1: 0,
			y1: 0,
			x2: 0,
			y2: 1,
			stops: [
				{ offset: 0, color, opacity },
				{ offset: 1, color, opacity: 0 },
			],
		};
	});

/** Contour fin d'une barre, un ton plus sombre que son remplissage. */
export const barStroke = (index: number) =>
	`color-mix(in oklab, var(--ts-chart-${index + 1}) 70%, black)`;

/* -------------------------------------------------------------------------- */
/* Legende, infobulle, carte                                                  */
/* -------------------------------------------------------------------------- */

/** Legende : une pastille et le nom de chaque serie, avec sa valeur si fournie. */
export const TsLegend = ({
	series,
	config,
	values,
	className,
}: {
	series: readonly string[];
	config?: TsChartConfig;
	/** Une valeur deja formatee par serie, affichee a droite du nom. */
	values?: readonly ReactNode[];
	className?: string;
}) => (
	<ul
		className={cx(
			values
				? "flex flex-col gap-2 text-sm"
				: "flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs",
			"text-muted-foreground",
			className,
		)}
	>
		{series.map((key, index) => (
			<li key={key} className="flex items-center gap-2">
				<span
					aria-hidden="true"
					className="size-2.5 shrink-0 rounded-[3px]"
					style={{ background: seriesColor(index, key, config) }}
				/>
				<span className={values ? "flex-1" : undefined}>
					{config?.[key]?.label ?? key}
				</span>
				{values && (
					<span className="font-medium whitespace-nowrap tabular-nums text-foreground">
						{values[index]}
					</span>
				)}
			</li>
		))}
	</ul>
);

/**
 * Le corps de l'infobulle : la categorie, puis une ligne par serie. Des qu'un
 * corps est rendu par React, TanStack retire son propre cadre : la carte (fond,
 * bordure, ombre) est donc portee ici, avec les tokens de surface du theme.
 */
export const TsTooltipBody = ({
	points,
	format,
	title,
	colorOf,
	variant = "default",
	seriesOrder,
}: {
	points: readonly ChartPoint[];
	format: (value: number) => string;
	title?: string | ((category: string) => string);
	/** `breakdown` : carte plus large, pastilles carrees, pour le detail d'un total. */
	variant?: "default" | "breakdown";
	/** L'ordre des lignes en `breakdown` (libelles des series). */
	seriesOrder?: readonly string[];
	/**
	 * La couleur d'une serie d'apres son libelle. La peinture du point ne
	 * convient pas : avec les degrades, c'est un `url(#…)`, vide en CSS.
	 */
	colorOf?: (label: string) => string | undefined;
}) => {
	if (points.length === 0) return null;
	const first = points[0];
	// Une part de camembert n'a pas de categorie : la ligne porte deja son nom.
	const x = (first.datum as Partial<TsChartRow>).x;
	const category = x !== undefined ? String(x) : undefined;
	const heading =
		typeof title === "function" ? title(category ?? "") : (title ?? category);
	const displayedPoints =
		variant === "breakdown" && seriesOrder
			? [...points].sort((a, b) => {
					const labelOf = (point: ChartPoint) => {
						const row = point.datum as Partial<TsChartRow> & { name?: string };
						return row.series ?? row.name ?? point.groupLabel;
					};
					return (
						seriesOrder.indexOf(labelOf(a)) - seriesOrder.indexOf(labelOf(b))
					);
				})
			: points;
	// Meme carte que `ChartTooltipContent` (Recharts) : titre, filet, une ligne
	// par serie avec une pastille ronde, le libelle attenue, la valeur en chasse fixe.
	return (
		<div
			className={cx(
				"grid items-start bg-popover text-popover-foreground shadow-lg",
				variant === "breakdown"
					? "min-w-52 gap-2 rounded-xl border border-border px-3.5 py-3"
					: "min-w-36 rounded-ui px-3 py-2.5 text-xs ring ring-border",
			)}
		>
			{heading && (
				<>
					<span
						className={cx(
							"font-medium",
							variant === "breakdown" && "text-sm text-muted-foreground",
						)}
					>
						{heading}
					</span>
					{variant === "default" && (
						<span
							aria-hidden="true"
							className="mt-1.5 mb-2 block h-px w-full bg-border"
						/>
					)}
				</>
			)}
			<div
				className={cx("grid", variant === "breakdown" ? "gap-2.5" : "gap-1.5")}
			>
				{displayedPoints.map((point) => {
					const row = point.datum as Partial<TsChartRow> & { name?: string };
					const label = row.series ?? row.name ?? point.groupLabel;
					const value = Number(row.value ?? point.yValue);
					return (
						<div key={point.key} className="flex w-full items-center gap-2">
							<span
								aria-hidden="true"
								className={cx(
									"shrink-0",
									variant === "breakdown"
										? "size-3 rounded-[4px] border border-border/60"
										: "size-2.5 rounded-full",
								)}
								style={{ background: colorOf?.(label) ?? point.color }}
							/>
							<div className="flex flex-1 items-center justify-between gap-4 leading-none">
								<span
									className={cx(
										variant === "breakdown"
											? "text-sm font-medium text-foreground"
											: "text-muted-foreground",
									)}
								>
									{label}
								</span>
								<span className="font-mono font-medium tabular-nums text-foreground">
									{format(value)}
								</span>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};

/** La variation d'un indicateur : signe, valeur et periode de reference. */
export type TsChartDelta = {
	/** Variation en pourcentage, positive ou negative. */
	value: number;
	/** Ce a quoi elle se compare, par exemple « vs last month ». */
	label?: string;
	/** Une baisse est-elle une bonne nouvelle (temps d'attente, couts) ? */
	invert?: boolean;
};

const Delta = ({ value, label, invert }: TsChartDelta) => {
	const good = invert ? value < 0 : value >= 0;
	return (
		<span className="text-xs text-muted-foreground">
			<span
				className={cx(
					"font-medium tabular-nums",
					good ? "text-success-text" : "text-destructive-text",
				)}
			>
				{value >= 0 ? "+" : "−"}
				{Math.abs(value).toFixed(1)}%
			</span>
			{label && ` ${label}`}
		</span>
	);
};

export type TsChartShellProps = {
	title?: string;
	description?: string;
	/** Le chiffre principal, deja formate, affiche sous le titre. */
	value?: ReactNode;
	/** La variation du chiffre principal. */
	delta?: TsChartDelta;
	/** Un controle a droite du titre : periode, menu, lien. */
	action?: ReactNode;
	children: ReactNode;
	legend?: ReactNode;
	className?: string;
};

/**
 * La carte qui entoure un graphique : titre, chiffre, variation, graphique,
 * legende. Sans titre ni chiffre, le graphique est rendu seul (pour l'inserer
 * dans un autre conteneur).
 */
export const TsChartShell = ({
	title,
	description,
	value,
	delta,
	action,
	children,
	legend,
	className,
}: TsChartShellProps) => {
	const hasHeader = title || description || value !== undefined;
	if (!hasHeader) {
		return (
			<div className={cx("flex flex-col gap-4", className)}>
				{children}
				{legend}
			</div>
		);
	}
	return (
		<figure
			className={cx(
				"flex w-full flex-col gap-5 rounded-card bg-card p-5 text-card-foreground shadow-xs ring-1 ring-border-card",
				className,
			)}
		>
			<figcaption className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
				<div className="flex min-w-0 flex-col gap-1">
					{title && (
						<span className="text-sm font-medium text-title-foreground">
							{title}
						</span>
					)}
					{value !== undefined && (
						<span className="mt-1 text-2xl leading-none font-medium tabular-nums text-title-foreground">
							{value}
						</span>
					)}
					{(delta || description) && (
						<span className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
							{delta && <Delta {...delta} />}
							{description}
						</span>
					)}
				</div>
				{(action || legend) && (
					<div className="flex items-center gap-3">
						{legend}
						{action}
					</div>
				)}
			</figcaption>
			{children}
		</figure>
	);
};

/* -------------------------------------------------------------------------- */
/* Cadre                                                                      */
/* -------------------------------------------------------------------------- */

type TsChartFrameProps = Omit<
	ComponentProps<typeof Chart>,
	"style" | "renderTooltipBody" | "height"
> & {
	/** En pixels ; `"auto"` laisse la hauteur aux classes (`h-70! lg:h-80!`). */
	height?: number | "auto";
	series: readonly string[];
	config?: TsChartConfig;
	/** Formate les valeurs de l'infobulle. */
	valueFormat?: (value: number) => string;
	/** Titre de l'infobulle ; par defaut, la categorie survolee. */
	tooltipTitle?: string | ((category: string) => string);
	/** Disposition du corps de l'infobulle. */
	tooltipVariant?: "default" | "breakdown";
};

/** A TanStack `Chart` wired to the jk-board theme tokens. */
export const TsChartFrame = ({
	series,
	config,
	className,
	height = 280,
	valueFormat = (value) => compact.format(value),
	tooltipTitle,
	tooltipVariant = "default",
	...props
}: TsChartFrameProps) => {
	const colors = new Map(
		series.map((key, index) => [
			config?.[key]?.label ?? key,
			seriesColor(index, key, config),
		]),
	);
	return (
		<Chart
			height={height === "auto" ? undefined : height}
			className={cx("text-xs text-muted-foreground tabular-nums", className)}
			style={paletteStyle(series, config)}
			renderTooltipBody={({ points }) => (
				<TsTooltipBody
					points={points as readonly ChartPoint[]}
					format={valueFormat}
					title={tooltipTitle}
					variant={tooltipVariant}
					seriesOrder={[...colors.keys()]}
					colorOf={(label) => colors.get(label)}
				/>
			)}
			{...props}
		/>
	);
};
