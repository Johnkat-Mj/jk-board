import type { NavigateOptions } from "@tanstack/react-router";

export type SidebarGroup = {
	id: string;
	title: string;
	items: SidebarItemProps[];
};

export type SidebarItemProps = {
	id: string;
	path: NonNullable<NavigateOptions["to"]> | string;
	text: string;
	icon: string;
	badge?: string;
};

export type Workspace = {
	id: string;
	name: string;
	plan: string;
	icon: string;
	/** Tuile du logo : fond plein --chart-n, glyphe clair (lisible sur la sidebar et dans le menu). */
	tone: string;
};

export const workspaces: Workspace[] = [
	{
		id: "northstar",
		name: "Northstar Store",
		plan: "Scale plan",
		icon: "solar--shop-2-bold",
		tone: "bg-chart-1 text-sidebar-foreground",
	},
	{
		id: "aurora",
		name: "Aurora Outlet",
		plan: "Growth plan",
		icon: "solar--star-shine-bold",
		tone: "bg-chart-2 text-sidebar-foreground",
	},
	{
		id: "nimbus",
		name: "Nimbus Goods",
		plan: "Starter plan",
		icon: "solar--cloud-bold",
		tone: "bg-chart-4 text-sidebar-foreground",
	},
];

export const sidebarGroups: SidebarGroup[] = [
	{
		id: "store",
		title: "Store",
		items: [
			{ id: "s1", path: "/", text: "Dashboard", icon: "solar--widget-2-bold" },
			{
				id: "s2",
				path: "#analytics",
				text: "Analytics",
				icon: "solar--chart-2-bold",
			},
			{
				id: "s3",
				path: "#products",
				text: "Products",
				icon: "solar--box-bold",
			},
			{
				id: "s4",
				path: "#orders",
				text: "Orders",
				icon: "solar--bag-4-bold",
				badge: "12",
			},
			{
				id: "s5",
				path: "#customers",
				text: "Customers",
				icon: "solar--users-group-two-rounded-bold",
			},
		],
	},
	{
		id: "management",
		title: "Management",
		items: [
			{
				id: "m1",
				path: "#inventory",
				text: "Inventory",
				icon: "solar--buildings-2-bold",
			},
			{
				id: "m2",
				path: "#discounts",
				text: "Discounts",
				icon: "solar--tag-bold",
			},
			{
				id: "m3",
				path: "#reviews",
				text: "Reviews",
				icon: "solar--star-bold",
				badge: "3",
			},
			{
				id: "m4",
				path: "#marketing",
				text: "Marketing",
				icon: "solar--volume-loud-bold",
			},
		],
	},
	{
		id: "finance",
		title: "Finance",
		items: [
			{
				id: "f1",
				path: "#payouts",
				text: "Payouts",
				icon: "solar--wallet-bold",
			},
			{
				id: "f2",
				path: "#reports",
				text: "Reports",
				icon: "solar--document-text-bold",
			},
			{
				id: "f3",
				path: "#taxes",
				text: "Taxes",
				icon: "solar--bill-check-bold",
			},
		],
	},
];
