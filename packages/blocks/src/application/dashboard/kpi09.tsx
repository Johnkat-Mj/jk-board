import { Badge } from "@/components/jk/badge";
import { Card } from "@/components/jk/card";
import { ProgressBar, ProgressBarTrack } from "@/components/jk/progress-bar";

export const Kpi09 = () => {
	return (
		<div className="max-w-7xl px-4 mx-auto">
			<div className="grid gap-4 md:grid-cols-3">
				<Card
					className="sm:[--card-padding:--spacing(6)] flex flex-col gap-4"
					size="md"
				>
					<div className="flex items-center justify-between">
						<h3 className="text-sm font-medium text-muted-foreground">
							Monthly Recurring Revenue
						</h3>
						<Badge variant="success">+8.2%</Badge>
					</div>
					<div className="space-y-2">
						<div className="text-2xl font-semibold text-title-foreground ">
							$12,426
						</div>
						<div className="text-xs text-muted-foreground">Target: $15,000</div>
					</div>
					<div>
						<div className="flex justify-between text-xs">
							<span className="text-muted-foreground">Progress</span>
							<span className="font-medium text-title-foreground ">83%</span>
						</div>
						<ProgressBar
							className="text-primary"
							aria-label="Progress"
							maxValue={100}
							value={83}
						>
							<ProgressBarTrack />
						</ProgressBar>
					</div>
				</Card>

				<Card
					className="sm:[--card-padding:--spacing(6)] flex flex-col gap-4"
					size="md"
				>
					<div className="flex items-center justify-between">
						<h3 className="text-sm font-medium text-muted-foreground">
							Customer Acquisition Cost
						</h3>
						<Badge
							className="border-transparent bg-destructive/10 text-destructive-text"
							variant="outline"
						>
							+$12
						</Badge>
					</div>
					<div className="space-y-2">
						<div className="text-2xl font-semibold text-title-foreground ">
							$89
						</div>
						<div className="text-xs text-muted-foreground">Target: $75</div>
					</div>
					<div>
						<div className="flex justify-between text-xs">
							<span className="text-muted-foreground">Progress</span>
							<span className="font-medium text-title-foreground ">119%</span>
						</div>
						<ProgressBar
							className="text-success"
							aria-label="Progress"
							maxValue={100}
							value={100}
						>
							<ProgressBarTrack />
						</ProgressBar>
					</div>
				</Card>

				<Card
					className="sm:[--card-padding:--spacing(6)] flex flex-col gap-4"
					size="md"
				>
					<div className="flex items-center justify-between">
						<h3 className="text-sm font-medium text-muted-foreground">
							Customer Lifetime Value
						</h3>
						<Badge variant="success">+$47</Badge>
					</div>
					<div className="space-y-2">
						<div className="text-2xl font-semibold text-title-foreground ">
							$1,247
						</div>
						<div className="text-xs text-muted-foreground">Target: $1,200</div>
					</div>
					<div>
						<div className="flex justify-between text-xs">
							<span className="text-muted-foreground">Progress</span>
							<span className="font-medium text-title-foreground ">104%</span>
						</div>
						<ProgressBar
							className="text-success"
							aria-label="Progress"
							maxValue={100}
							value={100}
						>
							<ProgressBarTrack />
						</ProgressBar>
					</div>
				</Card>
			</div>
		</div>
	);
};
