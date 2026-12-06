import type { Delta as DeltaValue } from "#/data/sales";
import { cx } from "#/lib/utils";

/**
 * Une variation : fleche, valeur, puis la periode de comparaison en texte
 * attenue. La couleur dit si c'est une bonne nouvelle, la fleche dit le sens.
 */
export function Delta({
	delta,
	context = "vs same point in Q3",
	stacked = false,
}: {
	delta: DeltaValue;
	context?: string;
	/** Le contexte passe a la ligne (cartes etroites). */
	stacked?: boolean;
}) {
	return (
		<span
			className={cx(
				"inline-flex flex-wrap items-center gap-x-1 text-[0.8125rem] font-medium tabular-nums",
				delta.good ? "text-success-text" : "text-destructive-text",
			)}
		>
			<span
				aria-hidden="true"
				className={cx(
					"iconify size-3",
					delta.direction === "up" ? "tabler--arrow-up" : "tabler--arrow-down",
				)}
			/>
			<span className="sr-only">
				{delta.direction === "up" ? "Up" : "Down"}
			</span>
			{delta.value}
			<span
				className={cx(
					"font-normal text-muted-foreground",
					stacked && "basis-full text-xs",
				)}
			>
				{context}
			</span>
		</span>
	);
}
