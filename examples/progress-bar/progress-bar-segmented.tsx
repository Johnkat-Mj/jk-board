"use client";

import { Label } from "@/components/jk/input";
import { ProgressBar } from "@/components/jk/progress-bar";

const tasks = [
	"Create a project",
	"Invite your team",
	"Connect GitHub",
	"Set up billing",
	"Ship a release",
];

/**
 * Rendu sur mesure par render props : une barre en segments pour une
 * checklist d'onboarding. La ProgressBar garde la valeur accessible.
 */
export const ProgressBarSegmented = () => {
	const done = 3;
	return (
		<ProgressBar
			value={done}
			maxValue={tasks.length}
			valueLabel={`${done} of ${tasks.length} steps`}
			className="w-full max-w-sm"
		>
			{({ valueText }) => (
				<>
					<div className="mb-2 flex items-center justify-between text-sm">
						<Label>Getting started</Label>
						<span className="text-muted-foreground">{valueText}</span>
					</div>
					<div aria-hidden="true" className="flex gap-1">
						{tasks.map((t, i) => (
							<span
								key={t}
								title={t}
								className={`h-1.5 flex-1 rounded-full ${i < done ? "bg-primary" : "bg-muted"}`}
							/>
						))}
					</div>
					<p className="mt-2 text-xs text-muted-foreground">
						Next: {tasks[done]}
					</p>
				</>
			)}
		</ProgressBar>
	);
};
