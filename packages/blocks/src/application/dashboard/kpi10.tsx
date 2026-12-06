import { Badge } from "@/components/jk/badge";
import { Card } from "@/components/jk/card";
import { Icon } from "@/components/jk/icon";

export const Kpi10 = () => {
	return (
		<div className="max-w-7xl px-4 w-full mx-auto">
			<div className=" grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
				<Card className="shadow-sm hover:shadow-md transition-shadow" size="md">
					<div className="flex items-center gap-2 text-muted-foreground mb-3 text-sm font-normal">
						<Icon name="ph--check-circle" className="size-4.5" /> Completed task
					</div>
					<div className="flex items-end justify-between mb-2">
						<span className="text-3xl font-medium text-title-foreground  tracking-tight">
							5,324
						</span>
						<Badge
							variant="success"
							className="px-1.5 text-[11px] flex items-center"
						>
							<Icon name="ph--trend-up" className="mr-1 size-2" /> 13%
						</Badge>
					</div>
					<p className="text-xs text-muted-foreground">
						Last month completed 1,231 task
					</p>
				</Card>

				<Card className="shadow-sm hover:shadow-md transition-shadow" size="md">
					<div className="flex items-center gap-2 text-muted-foreground mb-3 text-sm font-normal">
						<Icon name="ph--warning" className="size-4.5" /> Incomplete task
					</div>
					<div className="flex items-end justify-between mb-2">
						<span className="text-3xl font-medium text-title-foreground  tracking-tight">
							152
						</span>
						<Badge
							variant="success"
							className="px-1.5 text-[11px] flex items-center"
						>
							<Icon name="ph--trend-up" className="mr-1 size-2" /> 25%
						</Badge>
					</div>
					<p className="text-xs text-muted-foreground">
						Last month Incomplete 121 task
					</p>
				</Card>

				<Card className="shadow-sm hover:shadow-md transition-shadow" size="md">
					<div className="flex items-center gap-2 text-muted-foreground mb-3 text-sm font-normal">
						<Icon name="ph--timer" className="size-4.5" /> Overdue task
					</div>
					<div className="flex items-end justify-between mb-2">
						<span className="text-3xl font-medium text-title-foreground  tracking-tight">
							117
						</span>
						<Badge
							variant="success"
							className="px-1.5 text-[11px] flex items-center"
						>
							<Icon name="ph--trend-up" className="mr-1 size-2" /> 16%
						</Badge>
					</div>
					<p className="text-xs text-muted-foreground">
						Last month overdue 31 task
					</p>
				</Card>

				<Card className="shadow-sm hover:shadow-md transition-shadow" size="md">
					<div className="flex items-center gap-2 text-muted-foreground mb-3 text-sm font-normal">
						<Icon name="ph--timer" className="size-4.5" /> Overdue task
					</div>
					<div className="flex items-end justify-between mb-2">
						<span className="text-3xl font-medium text-title-foreground  tracking-tight">
							8h
						</span>
						<Badge
							variant="success"
							className="px-1.5 text-[11px] flex items-center"
						>
							<Icon name="ph--trend-up" className="mr-1 size-2" /> 42%
						</Badge>
					</div>
					<p className="text-xs text-muted-foreground">Last month average 7h</p>
				</Card>
			</div>
		</div>
	);
};
