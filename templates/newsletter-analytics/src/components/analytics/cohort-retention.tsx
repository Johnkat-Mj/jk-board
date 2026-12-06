import { Callout } from "#/components/jk/callout";
import {
	NativeTable,
	NativeTableCell,
	NativeTableColumn,
	NativeTableColumns,
	NativeTableRow,
	NativeTableRows,
} from "#/components/jk/native-table";
import {
	cohortInsight,
	cohortMonths,
	cohorts,
	numberFormat,
} from "#/data/analytics";
import { cx } from "#/lib/utils";
import { SectionHeading } from "./section-heading";

/**
 * Paliers de la heatmap, du plus faible au plus fort. Les classes sont ecrites
 * en entier pour que Tailwind les genere ; le texte passe en `primary-foreground`
 * des que le fond devient assez soutenu.
 */
const steps = [
	{ min: 0, cell: "bg-primary/15 text-title-foreground" },
	{ min: 66, cell: "bg-primary/25 text-title-foreground" },
	{ min: 72, cell: "bg-primary/40 text-title-foreground" },
	{ min: 78, cell: "bg-primary/60 text-title-foreground" },
	{ min: 85, cell: "bg-primary/80 text-primary-foreground" },
	{ min: 95, cell: "bg-primary text-primary-foreground" },
];

const stepFor = (value: number) =>
	[...steps].reverse().find((step) => value >= step.min) ?? steps[0];

const months = Array.from({ length: cohortMonths }, (_, i) => `Month ${i}`);

function Scale() {
	return (
		<div className="flex items-center gap-1.5 text-xs text-muted-foreground">
			<span>Lower</span>
			{steps.map((step) => (
				<span
					key={step.min}
					aria-hidden="true"
					className={cx("size-3 rounded-[3px]", step.cell)}
				/>
			))}
			<span>Higher retention</span>
		</div>
	);
}

export function CohortRetention() {
	return (
		<section
			aria-labelledby="cohort-title"
			className="flex min-w-0 flex-col gap-4 p-4 sm:p-5"
		>
			<SectionHeading
				id="cohort-title"
				title="Retention by cohort"
				description="Share of each monthly signup cohort still subscribed."
				aside={<Scale />}
			/>

			<NativeTable
				divider={false}
				className="border-separate border-spacing-0.5 [--gutter-x:--spacing(2)] [--gutter-y:--spacing(1)]"
			>
				<NativeTableColumns className="text-xs font-normal text-muted-foreground normal-case">
					<NativeTableColumn className="font-normal">Cohort</NativeTableColumn>
					<NativeTableColumn align="right" className="font-normal">
						Readers
					</NativeTableColumn>
					{months.map((month) => (
						<NativeTableColumn
							key={month}
							align="center"
							className="font-normal"
						>
							{month}
						</NativeTableColumn>
					))}
				</NativeTableColumns>
				<NativeTableRows divider={false}>
					{cohorts.map((row) => (
						<NativeTableRow key={row.cohort}>
							<NativeTableCell className="whitespace-nowrap text-foreground">
								{row.cohort}
							</NativeTableCell>
							<NativeTableCell
								align="right"
								className="text-muted-foreground tabular-nums"
							>
								{numberFormat.format(row.readers)}
							</NativeTableCell>
							{months.map((month, i) => {
								const value = row.retention[i];
								return (
									<NativeTableCell
										key={month}
										align="center"
										className={cx(
											"min-w-14 rounded-md text-xs font-medium tabular-nums",
											value === undefined ? "bg-muted/60" : stepFor(value).cell,
										)}
									>
										{value === undefined ? (
											<span className="sr-only">No data yet</span>
										) : (
											`${value}%`
										)}
									</NativeTableCell>
								);
							})}
						</NativeTableRow>
					))}
				</NativeTableRows>
			</NativeTable>

			<Callout type="note" message={cohortInsight} className="text-sm" />
		</section>
	);
}
