"use client";

import { Meter } from "@/components/jk/meter";

const usage = [
	{ label: "Photos", gb: 61, color: "bg-sky-500" },
	{ label: "Documents", gb: 24, color: "bg-violet-500" },
	{ label: "Backups", gb: 38, color: "bg-amber-500" },
];
const capacity = 200;

/**
 * Composition : un meter global et sa repartition. Le meter porte la valeur
 * accessible ; la barre segmentee en dessous n'est qu'un detail visuel.
 */
export const MeterStorage = () => {
	const used = usage.reduce((sum, u) => sum + u.gb, 0);
	return (
		<div className="w-full max-w-sm rounded-(--radius-lg) border border-border bg-background p-4">
			<Meter
				label="Storage"
				value={used}
				maxValue={capacity}
				valueLabel={`${used} GB of ${capacity} GB`}
				size="lg"
			>
				<div
					aria-hidden="true"
					className="flex h-2 w-full overflow-hidden rounded-full bg-muted"
				>
					{usage.map((u) => (
						<span
							key={u.label}
							className={u.color}
							style={{ width: `${(u.gb / capacity) * 100}%` }}
						/>
					))}
				</div>
				<ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
					{usage.map((u) => (
						<li key={u.label} className="flex items-center gap-1.5">
							<span className={`size-2 rounded-full ${u.color}`} />
							{u.label} · {u.gb} GB
						</li>
					))}
				</ul>
			</Meter>
		</div>
	);
};
