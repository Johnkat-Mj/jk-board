import type { ChartPoint } from "@tanstack/charts";
import { defineChart, link, rect, text } from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react/tooltip";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import {
	chartTooltip,
	gridTheme,
	paletteStyle,
	type TsChartConfig,
	TsTooltipBody,
} from "#/components/jk/ts-chart";
import {
	monthlySubscribers,
	numberFormat,
	subscriberAnnotation,
	subscriberCells,
	subscribersPerCell,
} from "#/data/analytics";
import { SectionHeading } from "./section-heading";

/**
 * Matrice de points : chaque mois a deux colonnes de cases (periode precedente
 * a gauche, periode courante a droite) ; une case vaut `subscribersPerCell`
 * abonnes. Dessinee avec les marques `rect` de TanStack Charts sur des echelles
 * lineaires, branchees sur le theme par les helpers de `ts-chart`.
 */

const series = ["previous", "current"] as const;

const config = {
	previous: {
		label: "Previous period",
		color: "color-mix(in oklab, var(--chart-1) 25%, transparent)",
	},
	current: { label: "This period", color: "var(--chart-1)" },
} satisfies TsChartConfig;

/** Demi-largeur d'une colonne et demi-ecart entre les deux colonnes d'un mois. */
const COLUMN = 0.2;
const GAP = 0.015;
const top = subscriberCells * subscribersPerCell;

type MatrixCell = {
	kind: "cell";
	key: string;
	month: string;
	/** Centre du mois sur l'axe x : regroupe les deux colonnes au survol. */
	center: number;
	x1: number;
	x2: number;
	y1: number;
	y2: number;
	series: string;
	/** Total du mois pour la serie : c'est ce que montre l'infobulle. */
	value: number;
	filled: boolean;
};

const cells: MatrixCell[] = monthlySubscribers.flatMap((row, index) => {
	const center = index + 0.5;
	return series.flatMap((key) => {
		const value = row[key];
		const filled = Math.round(value / subscribersPerCell);
		const [x1, x2] =
			key === "previous"
				? [center - COLUMN, center - GAP]
				: [center + GAP, center + COLUMN];
		return Array.from({ length: subscriberCells }, (_, level) => ({
			kind: "cell" as const,
			key: `${row.month}-${key}-${level}`,
			month: row.month,
			center,
			x1,
			x2,
			y1: level * subscribersPerCell,
			y2: (level + 1) * subscribersPerCell,
			series: config[key].label,
			value,
			filled: level < filled,
		}));
	});
});

const monthIndex = monthlySubscribers.findIndex(
	(row) => row.month === subscriberAnnotation.month,
);
const annotation = [
	{
		x: monthIndex + 0.5,
		y1: top + subscribersPerCell * 0.25,
		y2: top + subscribersPerCell * 1.1,
		label: subscriberAnnotation.label,
	},
];

const definition = defineChart({
	marks: [
		rect(
			cells.filter((cell) => !cell.filled),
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
			cells.filter((cell) => cell.filled),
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
		link(annotation, {
			x1: "x",
			x2: "x",
			y1: "y1",
			y2: "y2",
			stroke: "var(--muted-foreground)",
			strokeOpacity: 0.6,
			strokeDasharray: "3 3",
		}),
		text(annotation, {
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
			scale: () => scaleLinear().domain([0, monthlySubscribers.length]),
			grid: false,
			axis: {
				line: false,
				ticks: {
					values: monthlySubscribers.map((_, index) => index + 0.5),
					format: (value: number) =>
						monthlySubscribers[Math.floor(value)]?.month ?? "",
					line: false,
					padding: 8,
				},
			},
		},
		y: {
			// De la place au-dessus de la matrice pour le libelle du repere.
			scale: () => scaleLinear().domain([0, top + subscribersPerCell * 2]),
			grid: false,
			axis: {
				line: false,
				ticks: {
					values: [0, 5000, 10000, 15000, 20000],
					format: (value: number) => (value === 0 ? "0" : `${value / 1000}k`),
					line: false,
					padding: 10,
				},
			},
		},
	},
	color: { domain: series.map((key) => config[key].label) },
	theme: { ...gridTheme, focusRing: { radius: 3, strokeWidth: 2 } },
	focus: "group-x",
	tooltip: chartTooltip,
});

const colorOf = new Map(
	series.map((key) => [config[key].label, config[key].color]),
);

/**
 * L'infobulle montre le mois entier : les deux periodes, quelle que soit la
 * colonne survolee. Les lignes sont construites depuis les donnees du mois,
 * au format attendu par `TsTooltipBody`.
 */
function TooltipBody({ points }: { points: readonly ChartPoint[] }) {
	const focused = points
		.map((point) => point.datum as Partial<MatrixCell>)
		.find((datum) => datum.kind === "cell");
	const row = monthlySubscribers.find((r) => r.month === focused?.month);
	if (!row || !points[0]) return null;
	const rows = [...series].reverse().map((key) => ({
		...points[0],
		key: key,
		datum: { series: config[key].label, value: row[key] },
	})) as readonly ChartPoint[];
	return (
		<TsTooltipBody
			points={rows}
			title={row.month}
			format={(value) => numberFormat.format(value)}
			colorOf={(label) => colorOf.get(label)}
		/>
	);
}

function Legend() {
	return (
		<ul className="flex items-center gap-4 text-xs text-subtitle-foreground">
			<li className="flex items-center gap-1.5">
				<span
					aria-hidden="true"
					className="h-2.5 w-0.75 rounded-full bg-chart-1/70"
				/>
				This period
			</li>
			<li className="flex items-center gap-1.5">
				<span
					aria-hidden="true"
					className="h-2.5 w-0.75 rounded-full bg-chart-1/25"
				/>
				Previous period
			</li>
		</ul>
	);
}

export function SubscribersChart() {
	return (
		<section
			aria-labelledby="subscribers-title"
			className="flex flex-col gap-4 p-4"
		>
			<SectionHeading
				id="subscribers-title"
				title="Subscribers"
				description="Total active subscribers by month, compared with the previous 12 months."
				aside={<Legend />}
			/>
			{/* Sur petit ecran, la matrice garde des cases lisibles et defile. */}
			<div className="-mx-4 overflow-x-auto px-4">
				<Chart
					definition={definition}
					ariaLabel="Active subscribers by month, this period compared with the previous period"
					height={260}
					className="w-full min-w-2xl text-sm text-muted-foreground tabular-nums"
					style={paletteStyle(series, config)}
					renderTooltipBody={({ points }) => (
						<TooltipBody points={points as readonly ChartPoint[]} />
					)}
				/>
			</div>
		</section>
	);
}
