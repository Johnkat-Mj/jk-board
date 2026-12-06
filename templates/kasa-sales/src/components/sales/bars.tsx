import { Meter } from "react-aria-components";
import type { Part } from "#/data/sales";
import { cx } from "#/lib/utils";

/*
 * Les graphiques en barres HTML de la maquette : jauge d'objectif, entonnoir,
 * classement et barre segmentee. Une barre, un libelle lisible sans survol ;
 * les largeurs passent par `style`, le reste par les tokens.
 */

const partColors = [
	"bg-chart-1 text-white dark:text-black/85",
	"bg-chart-2 text-black/85",
	"bg-chart-3 text-black/85",
	"bg-chart-4 text-black/85",
	"bg-chart-5 text-black/85",
];
const dotColors = [
	"bg-chart-1",
	"bg-chart-2",
	"bg-chart-3",
	"bg-chart-4",
	"bg-chart-5",
];

// --------------------------------------------------------------- goal meter

/** Atteinte de l'objectif, avec le repere du rythme attendu. */
export function GoalMeter({
	value,
	pace,
	label,
}: {
	value: number;
	pace: number;
	label: string;
}) {
	return (
		<Meter value={value} aria-label={label} className="relative h-2.5">
			<span className="absolute inset-0 rounded-full bg-muted ring-1 ring-border ring-inset" />
			<span
				className="absolute inset-y-0 left-0 rounded-full bg-chart-1"
				style={{ width: `${value}%` }}
			/>
			<span
				aria-hidden="true"
				className="absolute -inset-y-1.25 -ml-px w-0.5 rounded-full bg-foreground ring-2 ring-card"
				style={{ left: `${pace}%` }}
			/>
		</Meter>
	);
}

// ------------------------------------------------------------------- funnel

/** Entonnoir : une barre par etape, volume et montant, taux de passage. */
export function Funnel({
	stages,
	format,
	label,
}: {
	stages: { label: string; count: number; amount: number }[];
	format: (value: number) => string;
	label: string;
}) {
	const max = Math.max(...stages.map((s) => s.count));
	return (
		<ol aria-label={label} className="flex flex-col gap-3 text-[0.8125rem]">
			{stages.map((stage, i) => {
				const previous = stages[i - 1];
				return (
					<li key={stage.label}>
						<div className="mb-1.25 flex items-baseline justify-between gap-2">
							<span className="text-title-foreground">{stage.label}</span>
							{previous && (
								<span className="text-xs text-muted-foreground tabular-nums">
									{Math.round((stage.count / previous.count) * 100)}% from
									previous
								</span>
							)}
						</div>
						<div className="pr-32">
							<div className="relative h-5">
								<span
									className="block h-5 rounded-r-sm bg-chart-1"
									style={{ width: `${(stage.count / max) * 100}%` }}
								/>
								<span
									className="absolute top-0 ml-2 leading-5 whitespace-nowrap text-muted-foreground tabular-nums"
									style={{ left: `${(stage.count / max) * 100}%` }}
								>
									<b className="font-medium text-title-foreground">
										{stage.count}
									</b>{" "}
									· {format(stage.amount)}
								</span>
							</div>
						</div>
					</li>
				);
			})}
		</ol>
	);
}

// ------------------------------------------------------------------ bar list

/** Classement en barres fines, valeur au bout, repere vertical (quota). */
export function BarList({
	items,
	max,
	marker,
	format,
	label,
}: {
	items: { name: string; sub?: string; value: number }[];
	max: number;
	marker?: number;
	format: (value: number) => string;
	label: string;
}) {
	const sorted = [...items].sort((a, b) => b.value - a.value);
	return (
		<ul aria-label={label} className="flex flex-col gap-3.5 text-[0.8125rem]">
			{sorted.map((item) => (
				<li key={item.name}>
					<div className="mb-1.5 flex min-w-0 items-center gap-2">
						<span className="truncate text-title-foreground">{item.name}</span>
						{item.sub && (
							<span className="whitespace-nowrap text-muted-foreground tabular-nums">
								{item.sub}
							</span>
						)}
						<span className="ms-auto text-title-foreground tabular-nums">
							{format(item.value)}
						</span>
					</div>
					<Meter
						value={Math.min(item.value, max)}
						maxValue={max}
						aria-label={`${item.name}: ${format(item.value)}`}
						className="relative h-2 rounded-full bg-muted"
					>
						<span
							className="absolute inset-y-0 left-0 rounded-full bg-chart-1"
							style={{ width: `${(Math.min(item.value, max) / max) * 100}%` }}
						/>
						{marker !== undefined && (
							<span
								aria-hidden="true"
								className="absolute -inset-y-1 -ml-px w-0.5 rounded-full bg-foreground"
								style={{ left: `${(marker / max) * 100}%` }}
							/>
						)}
					</Meter>
				</li>
			))}
		</ul>
	);
}

// ------------------------------------------------------------ segmented bar

/**
 * Un tout en parts, sur une barre de 28px : la part est ecrite dans le bloc
 * quand elle tient, et toujours dans la legende avec la valeur.
 */
export function SegmentedBar({
	parts,
	format,
	label,
}: {
	parts: Part[];
	format: (value: number) => string;
	label: string;
}) {
	const visible = parts.filter((part) => part.value > 0);
	const total = visible.reduce((sum, part) => sum + part.value, 0);
	const share = (value: number) => Math.round((value / total) * 100);
	return (
		<figure aria-label={label} className="flex flex-col gap-3">
			<div aria-hidden="true" className="flex h-7 gap-0.5">
				{visible.map((part, i) => (
					<span
						key={part.label}
						className={cx(
							"flex min-w-0.5 items-center rounded-sm text-xs tabular-nums",
							partColors[i],
						)}
						style={{ flexGrow: part.value, flexBasis: 0 }}
					>
						{share(part.value) >= 8 && (
							<span className="ps-2">{share(part.value)}%</span>
						)}
					</span>
				))}
			</div>
			<ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[0.8125rem]">
				{parts.map((part, i) => (
					<li key={part.label} className="flex items-center gap-1.5">
						<span
							aria-hidden="true"
							className={cx(
								"size-2 shrink-0 rounded-[2px]",
								part.value > 0 ? dotColors[i] : "bg-border",
							)}
						/>
						<span className="text-muted-foreground">{part.label}</span>
						<span className="font-medium text-title-foreground tabular-nums">
							{format(part.value)}
						</span>
					</li>
				))}
			</ul>
		</figure>
	);
}
