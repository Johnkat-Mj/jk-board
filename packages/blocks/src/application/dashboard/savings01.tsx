import { Card } from "@/components/jk/card";
import { ProgressBar, ProgressBarTrack } from "@/components/jk/progress-bar";

const circumference = 2 * Math.PI * 34;

export const Savings01 = () => {
	return (
		<Card className="mx-auto flex w-full max-w-sm flex-col gap-4 [--ui-padding:--spacing(5)]">
			<div className="flex items-start justify-between gap-3">
				<span className="flex min-w-0 flex-col gap-1">
					<span className="text-[15px] font-semibold text-title-foreground">
						Savings targets
					</span>
					<span className="text-sm text-muted-foreground">
						What the studio puts aside in 2026.
					</span>
				</span>
			</div>
			<div className="flex items-center gap-5">
				<svg
					aria-hidden="true"
					viewBox="0 0 80 80"
					className="size-24 shrink-0 -rotate-90"
					role="img"
					aria-label="Tax reserve, 72% reached"
				>
					<circle
						cx="40"
						cy="40"
						r="34"
						fill="none"
						strokeWidth="8"
						className="stroke-muted"
					/>
					<circle
						cx="40"
						cy="40"
						r="34"
						fill="none"
						strokeWidth="8"
						strokeLinecap="round"
						className="stroke-primary"
						strokeDasharray={`${(circumference * 0.72).toFixed(1)} 999`}
					/>
				</svg>
				<span className="flex flex-col gap-0.5">
					<span className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
						Tax reserve
					</span>
					<span className="text-2xl font-semibold tracking-tight text-title-foreground tabular-nums">
						€17,280
					</span>
					<span className="text-xs text-muted-foreground">
						72% of €24,000 · on track
					</span>
				</span>
			</div>
			<div className="flex flex-col gap-2 border-t border-border pt-4">
				<span className="flex justify-between text-sm">
					<span className="font-medium text-title-foreground">
						New equipment
					</span>
					<span className="text-muted-foreground tabular-nums">
						€3,230 / €8,500
					</span>
				</span>
				<ProgressBar
					aria-label="New equipment"
					value={38}
					maxValue={100}
					className="w-full text-primary"
				>
					<ProgressBarTrack />
				</ProgressBar>
			</div>
		</Card>
	);
};
