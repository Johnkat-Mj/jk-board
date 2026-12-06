import { Badge } from "@/components/jk/badge";
import { Card } from "@/components/jk/card";

export const Kpi06 = () => {
	return (
		<div className="max-w-7xl px-4 mx-auto">
			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
				<Card className="sm:[--card-padding:--spacing(6)]" size="md">
					<div className="flex items-center justify-between space-y-0 pb-2">
						<h4 className="text-sm font-medium text-muted-foreground">
							Total Revenue
						</h4>
						<span className="iconify ph--currency-dollar text-muted-foreground"></span>
					</div>
					<div className="space-y-2">
						<div className="text-2xl font-semibold text-title-foreground ">
							$45,231.89
						</div>
						<div className="flex items-center space-x-2 text-xs">
							<Badge variant="success" className="flex items-center space-x-1">
								<span className="iconify ph--trend-up text-xs"></span>
								<span>+20.1%</span>
							</Badge>
							<span className="text-muted-foreground">from last month</span>
						</div>
					</div>
				</Card>

				<Card className="sm:[--card-padding:--spacing(6)]" size="md">
					<div className="flex items-center justify-between space-y-0 pb-2">
						<h4 className="text-sm font-medium text-muted-foreground">
							Active Users
						</h4>
						<span
							aria-hidden="true"
							className="iconify ph--users text-muted-foreground"
						></span>
					</div>
					<div className="space-y-2">
						<div className="text-2xl font-semibold text-title-foreground ">
							2,350
						</div>
						<div className="flex items-center space-x-2 text-xs">
							<Badge variant="success" className="flex items-center space-x-1">
								<span className="iconify ph--trend-up text-xs"></span>
								<span>+180.1%</span>
							</Badge>
							<span className="text-muted-foreground">from last month</span>
						</div>
					</div>
				</Card>

				<Card className="sm:[--card-padding:--spacing(6)]" size="md">
					<div className="flex items-center justify-between space-y-0 pb-2">
						<h4 className="text-sm font-medium text-muted-foreground">Sales</h4>
						<span className="text-muted-foreground iconify ph--shopping-bag"></span>
					</div>
					<div className="space-y-2">
						<div className="text-2xl font-semibold text-title-foreground ">
							12,234
						</div>
						<div className="flex items-center space-x-2 text-xs">
							<Badge variant="success" className="flex items-center space-x-1">
								<span className="iconify ph--trend-up text-xs"></span>
								<span>+19%</span>
							</Badge>
							<span className="text-muted-foreground">from last month</span>
						</div>
					</div>
				</Card>

				<Card className="sm:[--card-padding:--spacing(6)]" size="md">
					<div className="flex items-center justify-between space-y-0 pb-2">
						<h4 className="text-sm font-medium text-muted-foreground">
							Page Views
						</h4>
						<span className="text-muted-foreground iconify ph--eye"></span>
					</div>
					<div className="space-y-2">
						<div className="text-2xl font-semibold text-title-foreground ">
							573,291
						</div>
						<div className="flex items-center space-x-2 text-xs">
							<Badge
								variant="outline"
								className="border-transparent bg-destructive/10 text-destructive-text flex items-center space-x-1"
							>
								<span className="iconify ph--trend-down text-xs"></span>
								<span>-2.5%</span>
							</Badge>
							<span className="text-muted-foreground">from last month</span>
						</div>
					</div>
				</Card>
			</div>
		</div>
	);
};
