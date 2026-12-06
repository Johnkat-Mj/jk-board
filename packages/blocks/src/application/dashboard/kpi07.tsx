import { Card } from "@/components/jk/card";

export const Kpi07 = () => {
	return (
		<div className="max-w-7xl px-4 mx-auto">
			<Card className="block w-full" size="md">
				<h2 className="block text-title-foreground  text-lg font-medium">
					Overview
				</h2>
				<p className="text-muted-foreground mt-1 text-sm">
					Visualize your main activities data
				</p>
				<div className="mt-6 grid gap-6 divide-y sm:grid-cols-2 divide-border-card sm:divide-x lg:divide-y-0 lg:grid-cols-4">
					<div className="sm:pr-6">
						<span className="text-muted-foreground text-sm">New Orders</span>
						<div className="mt-2 flex items-center justify-between gap-3">
							<span className="block text-title-foreground  text-xl font-semibold">
								639400
							</span>
							<div className="flex items-center text-success">
								<span className="size-4 iconify ph--trend-up mr-1.5"></span>
								<p className="text-sm">32%</p>
							</div>
						</div>
					</div>
					<div className="max-lg:border-r-0 pt-6 sm:pl-6 lg:pr-6 sm:pt-0">
						<span className="text-muted-foreground text-sm">New Customers</span>
						<div className="mt-2 flex items-center justify-between gap-3">
							<span className="block text-title-foreground  text-xl font-semibold">
								478000
							</span>
							<div className="flex items-center text-danger">
								<span className="size-4 iconify ph--trend-down mr-1.5"></span>
								<p className="text-sm">15%</p>
							</div>
						</div>
					</div>
					<div className="max-lg:border-l-0 pt-6 sm:pr-6 lg:pl-6 sm:pt-0">
						<span className="text-muted-foreground text-sm">New Customers</span>
						<div className="mt-2 flex items-center justify-between gap-3">
							<span className="block text-title-foreground  text-xl font-semibold">
								478000
							</span>
							<div className="flex items-center text-danger">
								<span className="size-4 iconify ph--trend-down mr-1.5"></span>
								<p className="text-sm">15%</p>
							</div>
						</div>
					</div>
					<div className="pt-6 max-lg:border-l-0 sm:pt-0">
						<span className="text-muted-foreground text-sm">New Customers</span>
						<div className="mt-2 flex items-center justify-between gap-3">
							<span className="block text-title-foreground  text-xl font-semibold">
								478000
							</span>
							<div className="flex items-center text-danger">
								<span className="size-4 iconify ph--trend-down mr-1.5"></span>
								<p className="text-sm">15%</p>
							</div>
						</div>
					</div>
				</div>
			</Card>
		</div>
	);
};
