import { Avatar } from "@/components/jk/avatar";
import { Badge } from "@/components/jk/badge";
import { Card } from "@/components/jk/card";
import { ProgressBar, ProgressBarTrack } from "@/components/jk/progress-bar";
import { Separator } from "@/components/jk/separator";

export const ProjectStatsPanel = () => {
	return (
		<div className="w-full max-w-5xl mx-auto px-4 py-10">
			<Card className="p-6" size="md">
				<div className="flex items-center justify-between mb-6">
					<h3 className="text-lg font-semibold text-foreground">
						Project Overview
					</h3>
					<Badge variant="success" className="flex items-center">
						<span className="size-1 rounded-full bg-current mr-1 inline-flex"></span>
						Active
					</Badge>
				</div>
				<div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
					<div>
						<div className="text-3xl font-bold text-foreground">12</div>
						<p className="mb-2 text-xs text-muted-foreground mt-1">
							Total Tasks
						</p>
						<ProgressBar
							maxValue={12}
							value={9}
							className="text-primary"
							aria-label="Progress"
						>
							<ProgressBarTrack />
						</ProgressBar>
					</div>
					<div>
						<div className="text-3xl font-bold text-foreground">8</div>
						<p className="mb-2 text-xs text-muted-foreground mt-1">Completed</p>
						<ProgressBar
							maxValue={9}
							value={6}
							className="text-success"
							aria-label="Progress"
						>
							<ProgressBarTrack />
						</ProgressBar>
					</div>
					<div>
						<div className="text-3xl font-bold text-foreground">3</div>
						<p className="pb-2 text-xs text-muted-foreground mt-1">
							In Progress
						</p>
						<ProgressBar
							maxValue={10}
							value={2.5}
							className="text-primary"
							aria-label="Progress"
						>
							<ProgressBarTrack />
						</ProgressBar>
					</div>
					<div>
						<div className="text-3xl font-bold text-foreground">1</div>
						<p className="mb-2 text-xs text-muted-foreground mt-1">Overdue</p>
						<ProgressBar
							maxValue={12}
							value={1}
							className="text-destructive"
							aria-label="Progress"
						>
							<ProgressBarTrack />
						</ProgressBar>
					</div>
				</div>
				<Separator className="my-6 border-muted" />
				<div className="flex items-center justify-between text-sm">
					<div className="flex items-center gap-4">
						<div className="flex items-center gap-1.5">
							<span className="size-2.5 rounded-full bg-primary"></span>
							<span className="text-muted-foreground">Dev</span>
						</div>
						<div className="flex items-center gap-1.5">
							<span className="size-2.5 rounded-full bg-accent"></span>
							<span className="text-muted-foreground">Design</span>
						</div>
						<div className="flex items-center gap-1.5">
							<span className="size-2.5 rounded-full bg-success"></span>
							<span className="text-muted-foreground">Done</span>
						</div>
					</div>
					<div className="flex items-center gap-2">
						<div className="flex -space-x-1.5">
							<Avatar
								src="/avatar2.webp"
								alt=""
								size="xs"
								radius="full"
								className="ring-2 ring-background"
							/>
							<Avatar
								text="SM"
								size="xs"
								radius="full"
								className="bg-foreground text-background ring-2 ring-background"
							/>
							<Avatar
								text="JD"
								size="xs"
								radius="full"
								className="bg-foreground text-background ring-2 ring-background"
							/>
							<Avatar
								text="+"
								size="xs"
								radius="full"
								className="ring-2 ring-background text-xs"
							/>
						</div>
						<span className="text-muted-foreground"> Due in 5d</span>
					</div>
				</div>
			</Card>
		</div>
	);
};
