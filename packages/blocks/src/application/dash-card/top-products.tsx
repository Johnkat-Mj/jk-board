import { Button } from "@/components/jk/button";
import { Card } from "@/components/jk/card";
import { Icon } from "@/components/jk/icon";
import { cx } from "@/lib/utils";

const products = [
	{ name: "Pro Plan Annual", revenue: "$12,450", sales: 43, trend: "up" },
	{ name: "Team Bundle", revenue: "$8,910", sales: 90, trend: "up" },
	{ name: "Pro Plan Monthly", revenue: "$4,350", sales: 150, trend: "up" },
	{ name: "Starter Plan", revenue: "$2,160", sales: 240, trend: "down" },
	{ name: "Enterprise Add-on", revenue: "$1,800", sales: 6, trend: "up" },
];

export const TopProducts = () => {
	return (
		<div className="w-full max-w-sm mx-auto px-4 py-10">
			<Card>
				<div className="flex items-center justify-between mb-4">
					<h3 className="text-sm font-semibold text-foreground">
						Top Products
					</h3>
					<Button size="xs" variant="outline">
						View All
					</Button>
				</div>
				<div className="divide-y divide-input">
					{products.map((product) => {
						const isUp = product.trend === "up";
						return (
							<div
								key={product.name}
								className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
							>
								<div className="flex-1 min-w-0">
									<p className="text-sm font-medium text-foreground truncate">
										{product.name}
									</p>
									<p className="text-xs text-muted-foreground">
										{product.sales} sales
									</p>
								</div>
								<div className="text-right ml-4">
									<p className="text-sm font-semibold text-foreground">
										{product.revenue}
									</p>
									<span
										className={cx(
											"inline-flex items-center text-xs",
											isUp ? "text-success" : "text-destructive",
										)}
									>
										<Icon
											name={isUp ? "ph--trend-up" : "ph--trend-down"}
											className="mr-0.5"
										/>
										{isUp ? "+12%" : "-3%"}
									</span>
								</div>
							</div>
						);
					})}
				</div>
			</Card>
		</div>
	);
};
