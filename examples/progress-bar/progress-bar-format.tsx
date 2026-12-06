"use client";

import { Label } from "@/components/jk/input";
import {
	ProgressBar,
	ProgressBarHeader,
	ProgressBarTrack,
	ProgressBarValue,
} from "@/components/jk/progress-bar";

/**
 * La valeur annoncee se regle : `formatOptions` (ici en unites), ou
 * `valueLabel` pour un texte libre. `minValue` / `maxValue` changent l'echelle.
 */
export const ProgressBarFormat = () => {
	return (
		<div className="flex w-full max-w-sm flex-col gap-5">
			<ProgressBar
				value={312}
				maxValue={500}
				formatOptions={{
					style: "unit",
					unit: "megabyte",
					unitDisplay: "short",
				}}
			>
				<ProgressBarHeader>
					<Label>Downloaded</Label>
					<ProgressBarValue className="text-muted-foreground tabular-nums" />
				</ProgressBarHeader>
				<ProgressBarTrack variant="primary" />
			</ProgressBar>
			<ProgressBar value={7} maxValue={12} valueLabel="7 of 12 lessons">
				<ProgressBarHeader>
					<Label>Course progress</Label>
					<ProgressBarValue className="text-muted-foreground" />
				</ProgressBarHeader>
				<ProgressBarTrack variant="success" />
			</ProgressBar>
		</div>
	);
};
