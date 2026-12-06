export type Kpi = {
	label: string;
	value: string;
	subtitle: string;
	change: string;
	trend: "up" | "down";
	icon: string;
	/** Tailwind classes for the icon tile (bg + text). */
	tile: string;
	/** Normalised-ish series for the sparkline. */
	series: number[];
};

export const kpis: Kpi[] = [
	{
		label: "Total Revenue",
		value: "$48,532",
		subtitle: "vs $43,140",
		change: "+12.5%",
		trend: "up",
		icon: "solar--dollar-minimalistic-bold",
		tile: "bg-chart-1/12 text-chart-1",
		series: [28, 32, 30, 38, 35, 42, 40, 48],
	},
	{
		label: "Orders",
		value: "1,423",
		subtitle: "vs 1,315",
		change: "+8.2%",
		trend: "up",
		icon: "solar--cart-large-2-bold",
		tile: "bg-chart-2/12 text-chart-2",
		series: [20, 24, 22, 26, 25, 30, 28, 34],
	},
	{
		label: "Avg. Order Value",
		value: "$124.32",
		subtitle: "vs $119.88",
		change: "+3.7%",
		trend: "up",
		icon: "solar--tag-bold",
		tile: "bg-chart-3/14 text-chart-3",
		series: [110, 112, 115, 113, 118, 120, 119, 124],
	},
	{
		label: "Conversion Rate",
		value: "3.24%",
		subtitle: "vs 4.04%",
		change: "-0.8pp",
		trend: "down",
		icon: "solar--sale-bold",
		tile: "bg-chart-4/16 text-chart-4",
		series: [4.0, 3.9, 3.95, 3.7, 3.6, 3.5, 3.4, 3.24],
	},
];

export type OrderStatus = "delivered" | "shipped" | "processing" | "cancelled";

export const recentOrders = [
	{
		id: "#ORD-0241",
		customer: "Sarah Johnson",
		email: "sarah@example.com",
		product: "Wireless Headphones",
		amount: 89.99,
		status: "delivered" as const,
		date: "2 min ago",
	},
	{
		id: "#ORD-0240",
		customer: "Mike Chen",
		email: "mike@example.com",
		product: "Leather Backpack",
		amount: 149.99,
		status: "shipped" as const,
		date: "15 min ago",
	},
	{
		id: "#ORD-0239",
		customer: "Emma Davis",
		email: "emma@example.com",
		product: "Running Shoes",
		amount: 129.99,
		status: "processing" as const,
		date: "1 hour ago",
	},
	{
		id: "#ORD-0238",
		customer: "James Wilson",
		email: "james@example.com",
		product: "Smart Watch",
		amount: 249.99,
		status: "delivered" as const,
		date: "2 hours ago",
	},
	{
		id: "#ORD-0237",
		customer: "Lisa Brown",
		email: "lisa@example.com",
		product: "Yoga Mat",
		amount: 39.99,
		status: "cancelled" as const,
		date: "3 hours ago",
	},
	{
		id: "#ORD-0236",
		customer: "David Lee",
		email: "david@example.com",
		product: "Coffee Maker",
		amount: 79.99,
		status: "processing" as const,
		date: "4 hours ago",
	},
];

export const topProducts = [
	{
		name: "Wireless Headphones",
		sold: 234,
		revenue: "$20,766",
		growth: "+18%",
		stock: 18,
		icon: "solar--headphones-round-bold",
	},
	{
		name: "Leather Backpack",
		sold: 187,
		revenue: "$27,983",
		growth: "+12%",
		stock: 42,
		icon: "solar--backpack-bold",
	},
	{
		name: "Running Shoes",
		sold: 156,
		revenue: "$20,264",
		growth: "+24%",
		stock: 8,
		icon: "solar--running-bold",
	},
	{
		name: "Smart Watch",
		sold: 98,
		revenue: "$24,499",
		growth: "+8%",
		stock: 24,
		icon: "solar--watch-round-bold",
	},
	{
		name: "Yoga Mat",
		sold: 87,
		revenue: "$3,479",
		growth: "+32%",
		stock: 5,
		icon: "solar--dumbbell-bold",
	},
];

/** Revenu du mois par canal d'acquisition, en dollars. */
export const channels = [
	{ name: "Direct", revenue: 16986 },
	{ name: "Organic Search", revenue: 13589 },
	{ name: "Social Media", revenue: 9706 },
	{ name: "Email", revenue: 5824 },
	{ name: "Referral", revenue: 2427 },
];
