import { Tracker } from "#/components/jk/tracker";
import {
	type GrowthItem,
	growthBreakdown,
	growthPeriod,
	netGrowth,
	signed,
} from "#/data/analytics";
import { cx } from "#/lib/utils";
import { SectionHeading } from "./section-heading";

/** Nombre de segments de chaque jauge. */
const SEGMENTS = 20;
const largest = Math.max(...growthBreakdown.map((g) => Math.abs(g.value)));

function GrowthRow({ item }: { item: GrowthItem }) {
	const gain = item.value >= 0;
	// Au moins un segment, pour qu'une petite valeur reste visible.
	const filled = Math.max(
		1,
		Math.round((Math.abs(item.value) / largest) * SEGMENTS),
	);
	const segments = Array.from({ length: SEGMENTS }, (_, index) => ({
		color:
			index < filled
				? gain
					? "bg-success/70"
					: "bg-destructive/70"
				: "bg-muted",
	}));

	return (
		<li className="flex flex-col gap-2">
			<div className="flex items-center justify-between gap-3 text-sm">
				<span className="text-foreground">{item.label}</span>
				<span
					className={cx(
						"font-medium tabular-nums",
						gain ? "text-success-text" : "text-destructive-text",
					)}
				>
					{signed(item.value)}
				</span>
			</div>
			<Tracker
				data={segments}
				disabledTooltip
				aria-hidden="true"
				className="h-3"
			/>
		</li>
	);
}

export function GrowthBreakdown() {
	return (
		<section
			aria-labelledby="growth-title"
			className="flex min-w-0 flex-col gap-4 p-4 sm:p-5"
		>
			<SectionHeading
				id="growth-title"
				title="Growth breakdown"
				description={growthPeriod}
			/>

			<ul className="flex flex-col gap-4">
				{growthBreakdown.map((item) => (
					<GrowthRow key={item.label} item={item} />
				))}
			</ul>

			<div className="mt-auto flex items-center justify-between border-t border-border pt-3">
				<span className="text-sm font-medium text-title-foreground">
					Net growth
				</span>
				<span
					className={cx(
						"text-base font-medium tabular-nums",
						netGrowth >= 0 ? "text-success-text" : "text-destructive-text",
					)}
				>
					{signed(netGrowth)}
				</span>
			</div>
		</section>
	);
}
