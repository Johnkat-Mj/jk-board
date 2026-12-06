import type { ChartPoint } from "@tanstack/charts";
import { cell, defineChart, text } from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react/tooltip";
import { scaleBand } from "@tanstack/charts/scales/band";
import { chartTooltip, gridTheme } from "#/components/jk/ts-chart";
import {
	cohortInsight,
	cohortMonths,
	cohorts,
	numberFormat,
} from "#/data/analytics";
import { cx } from "#/lib/utils";
import { SectionHeading } from "./section-heading";

/**
 * Cohort grid : une ligne par cohorte d'inscription, une colonne par mois
 * ecoule. Dessinee avec les marques `cell` et `text` de TanStack Charts, elle a
 * le meme survol, le meme focus clavier et la meme infobulle que les graphiques.
 */

/**
 * Paliers de retention, du plus faible au plus fort. `fill` (pour le graphique)
 * et `swatch` (pour la legende HTML) donnent la meme couleur : un melange de
 * --chart-1 avec la transparence, comme les classes `bg-chart-1/NN` de Tailwind.
 */
const steps = [
	{ min: 0, fill: 18, swatch: "bg-chart-1/18" },
	{ min: 60, fill: 30, swatch: "bg-chart-1/30" },
	{ min: 70, fill: 45, swatch: "bg-chart-1/45" },
	{ min: 80, fill: 60, swatch: "bg-chart-1/60" },
	{ min: 90, fill: 80, swatch: "bg-chart-1/80" },
	{ min: 95, fill: 100, swatch: "bg-chart-1" },
];

const stepOf = (value: number) => {
	let index = 0;
	steps.forEach((step, i) => {
		if (value >= step.min) index = i;
	});
	return index;
};

/** Le texte passe en clair sur les paliers soutenus (a partir de 80 %). */
const STRONG_STEP = 3;

const months = Array.from({ length: cohortMonths }, (_, i) => `Month ${i}`);
const columns = ["Cohort", "Readers", ...months];
const rowsDomain = cohorts.map((c) => c.cohort);

type GridCell = {
	kind: "cell";
	cohort: string;
	month: string;
	readers: number;
	/** `null` : le mois n'est pas encore ecoule. */
	value: number | null;
	step: string;
};

type GridLabel = {
	kind: "label";
	cohort: string;
	column: string;
	text: string;
};

const gridCells: GridCell[] = cohorts.flatMap((row) =>
	months.map((month, index) => {
		const value = row.retention[index] ?? null;
		return {
			kind: "cell",
			cohort: row.cohort,
			month,
			readers: row.readers,
			value,
			step: value === null ? "empty" : `step-${stepOf(value)}`,
		};
	}),
);

const labels: GridLabel[] = cohorts.flatMap((row) => [
	{ kind: "label", cohort: row.cohort, column: "Cohort", text: row.cohort },
	{
		kind: "label",
		cohort: row.cohort,
		column: "Readers",
		text: numberFormat.format(row.readers),
	},
]);

const filled = gridCells.filter((c) => c.value !== null);

const definition = defineChart({
	marks: [
		// Les libelles d'abord : l'echelle de bande prend l'ordre des colonnes
		// dans l'ordre ou elle les rencontre (Cohort, Readers, puis les mois).
		text(
			labels.filter((l) => l.column === "Cohort"),
			{
				x: "column",
				y: "cohort",
				text: "text",
				fill: "var(--title-foreground)",
				fontSize: 13,
			},
		),
		text(
			labels.filter((l) => l.column === "Readers"),
			{
				x: "column",
				y: "cohort",
				text: "text",
				fill: "var(--muted-foreground)",
				fontSize: 13,
			},
		),
		cell(gridCells, {
			x: "month",
			y: "cohort",
			color: "step",
			key: (c) => `${c.cohort}-${c.month}`,
			inset: 1.5,
			radius: 4,
			states: [{ when: { focus: "unmatched" }, style: { opacity: 0.45 } }],
		}),
		text(filled, {
			// Meme cle que la case : survoler le libelle, c'est survoler la case.
			key: (c) => `${c.cohort}-${c.month}`,
			x: "month",
			y: "cohort",
			states: [{ when: { focus: "unmatched" }, style: { opacity: 0.45 } }],
			text: (c) => `${c.value}%`,
			// Clair sur les paliers soutenus en theme clair, titre en theme sombre.
			fill: (c) =>
				stepOf(c.value ?? 0) >= STRONG_STEP
					? "light-dark(var(--card), var(--title-foreground))"
					: "var(--title-foreground)",
			fontSize: 12,
			fontWeight: 500,
		}),
	],
	scales: {
		x: {
			scale: () => scaleBand<string>().domain(columns).padding(0),
			side: "top",
			grid: false,
			axis: { line: false, ticks: { line: false, padding: 6 } },
		},
		y: {
			scale: () => scaleBand<string>().domain(rowsDomain).padding(0),
			axis: false,
			grid: false,
		},
	},
	color: {
		domain: ["empty", ...steps.map((_, i) => `step-${i}`)],
		range: [
			"var(--muted)",
			...steps.map(
				(step) =>
					`color-mix(in oklab, var(--chart-1) ${step.fill}%, transparent)`,
			),
		],
	},
	margin: { left: 0, right: 0, bottom: 0 },
	// Pas d'anneau de focus : la case survolee reste nette, les autres s'estompent.
	theme: { ...gridTheme, focusRing: false },
	tooltip: chartTooltip,
});

function TooltipBody({ points }: { points: readonly ChartPoint[] }) {
	const datum = points
		.map((point) => point.datum as GridCell | GridLabel)
		.find((d): d is GridCell => d.kind === "cell");
	if (!datum) return null;
	const still =
		datum.value === null
			? null
			: Math.round((datum.readers * datum.value) / 100);
	return (
		<div className="flex min-w-40 flex-col gap-1.5 rounded-[10px] border border-border bg-popover px-2.5 py-2 text-popover-foreground shadow-lg">
			<p className="text-xs text-muted-foreground">
				{datum.cohort} · {datum.month}
			</p>
			{datum.value === null ? (
				<p className="text-xs text-foreground">Not reached yet</p>
			) : (
				<>
					<div className="flex items-center gap-2 text-xs">
						<span
							aria-hidden="true"
							className={cx(
								"size-2 shrink-0 rounded-[3px]",
								steps[stepOf(datum.value)].swatch,
							)}
						/>
						<span className="flex-1 text-muted-foreground">Retained</span>
						<span className="font-medium tabular-nums text-foreground">
							{datum.value}%
						</span>
					</div>
					<div className="flex items-center gap-2 text-xs">
						<span aria-hidden="true" className="size-2 shrink-0" />
						<span className="flex-1 text-muted-foreground">
							Still subscribed
						</span>
						<span className="font-medium tabular-nums text-foreground">
							{numberFormat.format(still ?? 0)} /{" "}
							{numberFormat.format(datum.readers)}
						</span>
					</div>
				</>
			)}
		</div>
	);
}

function Scale() {
	return (
		<div className="flex items-center gap-1 text-xs text-muted-foreground">
			<span className="me-0.5">Lower</span>
			{steps.map((step) => (
				<span
					key={step.min}
					aria-hidden="true"
					className={cx("size-2.5 rounded-[3px]", step.swatch)}
				/>
			))}
			<span className="ms-0.5">Higher retention</span>
		</div>
	);
}

export function CohortGrid() {
	return (
		<section
			aria-labelledby="cohort-title"
			className="flex min-w-0 flex-col gap-4 p-4"
		>
			<SectionHeading
				id="cohort-title"
				title="Retention by cohort"
				description="Share of each monthly signup cohort still subscribed."
				aside={<Scale />}
			/>

			<div className="-mx-4 overflow-x-auto px-4">
				<Chart
					definition={definition}
					ariaLabel="Retention by signup cohort and month since signup"
					height={206}
					className="w-full min-w-xl text-xs text-muted-foreground tabular-nums"
					renderTooltipBody={({ points }) => (
						<TooltipBody points={points as readonly ChartPoint[]} />
					)}
				/>
			</div>

			<p className="flex items-center gap-2 rounded-lg border border-border bg-surface-background px-2.5 py-2 text-xs text-subtitle-foreground">
				<span
					aria-hidden="true"
					className="iconify ph--sparkle-fill size-3.5 shrink-0 text-chart-1"
				/>
				{cohortInsight}
			</p>
		</section>
	);
}
