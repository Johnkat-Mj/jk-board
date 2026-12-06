"use client";

import { Label } from "@/components/jk/input";
import {
	ProgressBar,
	ProgressBarHeader,
	ProgressBarTrack,
	ProgressBarValue,
} from "@/components/jk/progress-bar";

const rows = [
	{ label: "Primary · sm", value: 32, variant: "primary", size: "sm" },
	{ label: "Success · md", value: 64, variant: "success", size: "md" },
	{ label: "Warning · md", value: 78, variant: "warning", size: "md" },
	{ label: "Destructive · lg", value: 92, variant: "destructive", size: "lg" },
] as const;

/** `size` et `variant` sur la piste. Sans variant, la barre prend la couleur du texte. */
export const ProgressBarVariants = () => {
	return (
		<div className="flex w-full max-w-sm flex-col gap-5">
			{rows.map((r) => (
				<ProgressBar key={r.label} value={r.value}>
					<ProgressBarHeader>
						<Label>{r.label}</Label>
						<ProgressBarValue className="text-muted-foreground tabular-nums" />
					</ProgressBarHeader>
					<ProgressBarTrack variant={r.variant} size={r.size} />
				</ProgressBar>
			))}
			<ProgressBar value={48} className="text-violet-500">
				<ProgressBarHeader>
					<Label>Any color via text-*</Label>
					<ProgressBarValue className="text-muted-foreground tabular-nums" />
				</ProgressBarHeader>
				<ProgressBarTrack />
			</ProgressBar>
		</div>
	);
};
