import { Badge } from "@/components/jk/badge";
import { Button } from "@/components/jk/button";
import { Card } from "@/components/jk/card";
import { Icon } from "@/components/jk/icon";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "@/components/jk/select";
import {
	Table,
	TableCell,
	TableColumn,
	TableColumns,
	TableRow,
	TableRows,
} from "@/components/jk/table";
import { cx } from "@/lib/utils";

const stats = [
	{
		label: "Total Revenue",
		value: "$54,390",
		icon: "ph--currency-dollar",
		tone: "primary",
		change: "12.5%",
		up: true,
	},
	{
		label: "Total Users",
		value: "2,841",
		icon: "ph--users",
		tone: "accent",
		change: "8.2%",
		up: true,
	},
	{
		label: "Active Orders",
		value: "342",
		icon: "ph--shopping-cart",
		tone: "success",
		change: "3.1%",
		up: true,
	},
	{
		label: "Growth Rate",
		value: "+18.7%",
		icon: "ph--chart-line-up",
		tone: "warning",
		change: "2.1%",
		up: false,
	},
] as const;

const toneClasses = {
	primary: "bg-primary/10 text-primary",
	accent: "bg-accent/10 text-accent",
	success: "bg-success/10 text-success",
	warning: "bg-warning/10 text-warning",
};

const recentOrders = [
	{
		id: "#ORD-001",
		customer: "Alex Rivera",
		product: "Pro Plan Monthly",
		amount: "$29.00",
		status: "completed",
		date: "2 min ago",
	},
	{
		id: "#ORD-002",
		customer: "Sarah Chen",
		product: "Team Bundle",
		amount: "$99.00",
		status: "completed",
		date: "15 min ago",
	},
	{
		id: "#ORD-003",
		customer: "Michael Johnson",
		product: "Pro Plan Annual",
		amount: "$290.00",
		status: "processing",
		date: "1 hour ago",
	},
	{
		id: "#ORD-004",
		customer: "Emily Davis",
		product: "Starter Plan",
		amount: "$9.00",
		status: "completed",
		date: "3 hours ago",
	},
	{
		id: "#ORD-005",
		customer: "David Kim",
		product: "Team Bundle",
		amount: "$99.00",
		status: "failed",
		date: "5 hours ago",
	},
];

const topProducts = [
	{ name: "Pro Plan Annual", revenue: "$12,450", sales: 43, trend: "up" },
	{ name: "Team Bundle", revenue: "$8,910", sales: 90, trend: "up" },
	{ name: "Pro Plan Monthly", revenue: "$4,350", sales: 150, trend: "up" },
	{ name: "Starter Plan", revenue: "$2,160", sales: 240, trend: "down" },
	{ name: "Enterprise Add-on", revenue: "$1,800", sales: 6, trend: "up" },
];

const statusBadge = {
	completed: { variant: "success", label: "Completed" },
	processing: { variant: "warning", label: "Processing" },
	failed: { variant: "destructive", label: "Failed" },
} as const;

const headClass = "text-xs uppercase tracking-wider";

export const DashAnalytics = () => {
	return (
		<div className="w-full max-w-7xl px-1 sm:px-4 mx-auto space-y-6">
			<div>
				<h2 className="text-xl font-semibold text-foreground">Dashboard</h2>
				<p className="text-sm text-muted-foreground mt-0.5">
					Overview of your business performance.
				</p>
			</div>

			<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
				{stats.map((stat) => (
					<Card key={stat.label} size="md">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm text-muted-foreground">{stat.label}</p>
								<p className="text-2xl font-bold text-foreground mt-1">
									{stat.value}
								</p>
							</div>
							<div
								className={cx(
									"size-10 rounded-ui flex items-center justify-center",
									toneClasses[stat.tone],
								)}
							>
								<Icon name={stat.icon} className="text-xl" />
							</div>
						</div>
						<div className="flex items-center gap-1.5 mt-4 text-xs">
							<span
								className={cx(
									"flex items-center",
									stat.up ? "text-success" : "text-destructive",
								)}
							>
								<Icon
									name={stat.up ? "ph--trend-up" : "ph--trend-down"}
									className="mr-0.5"
								/>
								{stat.change}
							</span>
							<span className="text-muted-foreground">vs last month</span>
						</div>
					</Card>
				))}
			</div>

			<div className="grid lg:grid-cols-3 gap-6">
				<Card className="lg:col-span-2" size="md">
					<div className="flex items-center justify-between mb-4">
						<h3 className="text-sm font-semibold text-foreground">
							Revenue Overview
						</h3>
						<Select
							aria-label="Period"
							defaultSelectedKey="30d"
							className="w-28"
						>
							<SelectTrigger />
							<SelectContent>
								<SelectItem id="7d">7 days</SelectItem>
								<SelectItem id="30d">30 days</SelectItem>
								<SelectItem id="90d">90 days</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div className="h-48 sm:h-64 rounded-ui bg-card border border-border flex items-center justify-center">
						<div className="text-center">
							<Icon
								name="ph--chart-bar"
								className="text-4xl text-muted-foreground"
							/>
							<p className="text-sm text-muted-foreground mt-2">
								Chart area — integrate with your preferred chart library
							</p>
						</div>
					</div>
				</Card>

				<Card size="md">
					<h3 className="text-sm font-semibold text-foreground mb-4">
						Top Products
					</h3>
					<div className="divide-y divide-input">
						{topProducts.map((product) => {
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

			<Card className="[--card-padding:0px]" size="custom">
				<div className="px-4 py-3 border-b border-border flex items-center justify-between">
					<h3 className="text-sm font-semibold text-foreground">
						Recent Orders
					</h3>
					<Button size="xs" variant="outline">
						View All
					</Button>
				</div>
				<Table
					aria-label="Recent orders"
					className="text-left [--gutter-x:--spacing(4)] [--gutter-y:--spacing(3)]"
				>
					<TableColumns className="bg-card">
						<TableColumn isRowHeader className={headClass}>
							Order
						</TableColumn>
						<TableColumn className={headClass}>Customer</TableColumn>
						<TableColumn className={cx(headClass, "hidden sm:table-cell")}>
							Product
						</TableColumn>
						<TableColumn className={cx(headClass, "hidden md:table-cell")}>
							Date
						</TableColumn>
						<TableColumn className={headClass}>Amount</TableColumn>
						<TableColumn className={headClass}>Status</TableColumn>
					</TableColumns>
					<TableRows
						items={recentOrders}
						className="divide-y divide-border [--gutter-x:--spacing(4)] [--gutter-y:--spacing(3)]"
					>
						{recentOrders.map((order) => {
							const badge =
								statusBadge[order.status as keyof typeof statusBadge];
							return (
								<TableRow key={order.id}>
									<TableCell>
										<span className="text-sm font-medium text-foreground">
											{order.id}
										</span>
									</TableCell>
									<TableCell>
										<span className="text-sm text-foreground">
											{order.customer}
										</span>
									</TableCell>
									<TableCell className="hidden sm:table-cell">
										<span className="text-sm text-muted-foreground">
											{order.product}
										</span>
									</TableCell>
									<TableCell className="hidden md:table-cell">
										<span className="text-sm text-muted-foreground">
											{order.date}
										</span>
									</TableCell>
									<TableCell>
										<span className="text-sm font-medium text-foreground">
											{order.amount}
										</span>
									</TableCell>
									<TableCell>
										<Badge variant={badge.variant}>{badge.label}</Badge>
									</TableCell>
								</TableRow>
							);
						})}
					</TableRows>
				</Table>
			</Card>
		</div>
	);
};
