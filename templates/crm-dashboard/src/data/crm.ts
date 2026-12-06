/**
 * Donnees de demonstration du dashboard Meridian. Les composants n'ont aucun
 * chiffre en dur : pour brancher une vraie source, remplacer ces constantes par
 * le resultat d'un loader de route.
 */

export const money = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0,
});

export const compactMoney = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	notation: "compact",
	maximumFractionDigits: 1,
});

export const numberFormat = new Intl.NumberFormat("en-US");

export const user = {
	name: "Daniel Carter",
	role: "Sales Director",
	email: "daniel@meridian.app",
	avatar: "/avatar.webp",
};

// ----------------------------------------------------------------- workspaces

export type Workspace = {
	id: string;
	icon:string,
	name: string;
	plan: string;
	tone: string;
};

/** `tone` : fond plein de la tuile, un palier --chart-n. */
export const workspaces: Workspace[] = [
	{
		id: "meridian",
		icon:"ph--star-of-david",
		name: "Meridian Sales",
		plan: "Growth plan",
		tone: "bg-chart-1",
	},
	{
		id: "northwind",
		icon:"ph--lightning-fill",
		name: "Northwind Labs",
		plan: "Starter plan",
		tone: "bg-chart-2",
	},
];

// ------------------------------------------------------------------ navigation

export type NavItem = {
	label: string;
	icon: string;
	href: string;
	badge?: string;
	current?: boolean;
};

export const mainNav: NavItem[] = [
	{
		label: "Dashboard",
		icon: "ph--squares-four",
		href: "/",
		current: true,
	},
	{ label: "Pipeline", icon: "ph--kanban", href: "#" },
	{ label: "Contacts", icon: "ph--users-three", href: "#" },
	{ label: "Accounts", icon: "ph--buildings", href: "#" },
	{ label: "Tasks", icon: "ph--check-square", href: "#", badge: "12" },
	{ label: "Calendar", icon: "ph--calendar-blank", href: "#" },
	{ label: "Inbox", icon: "ph--tray", href: "#", badge: "5" },
	{ label: "Reports", icon: "ph--chart-line-up", href: "#" },
];

/** Segments commerciaux : `tone` est une pastille --chart-n. */
export const spaces = [
	{ label: "Enterprise", tone: "bg-chart-1" },
	{ label: "Mid-market", tone: "bg-chart-2" },
	{ label: "Partners", tone: "bg-chart-3" },
	{ label: "Renewals", tone: "bg-chart-5" },
];

// ------------------------------------------------------------------------ KPI

export type Kpi = {
	label: string;
	value: string;
	/** Variation en % par rapport au mois precedent. */
	change: number;
	/** Une baisse est-elle une bonne nouvelle ? */
	invert?: boolean;
	icon: string;
	/** Tuile d'icone teintee : un palier --chart-n. */
	tone: string;
};

export const kpis: Kpi[] = [
	{
		label: "Pipeline value",
		value: "$1.28M",
		change: 18.3,
		icon: "ph--briefcase",
		tone: "bg-chart-1/12 text-chart-1",
	},
	{
		label: "Deals won",
		value: "142",
		change: 9.6,
		icon: "ph--trophy",
		tone: "bg-chart-3/14 text-chart-3",
	},
	{
		label: "New leads",
		value: "1,284",
		change: 12.4,
		icon: "ph--user-plus",
		tone: "bg-chart-2/12 text-chart-2",
	},
	{
		label: "Sales cycle",
		value: "21 days",
		change: -3.2,
		invert: true,
		icon: "ph--clock",
		tone: "bg-chart-4/20 text-chart-4",
	},
];

// ----------------------------------------------------------- revenue overview

export const monthlyRevenue = [
	{ month: "Jan", current: 78000, previous: 61000 },
	{ month: "Feb", current: 83000, previous: 68000 },
	{ month: "Mar", current: 89000, previous: 73000 },
	{ month: "Apr", current: 94000, previous: 76000 },
	{ month: "May", current: 102000, previous: 82000 },
	{ month: "Jun", current: 108000, previous: 87000 },
	{ month: "Jul", current: 114000, previous: 91000 },
	{ month: "Aug", current: 119000, previous: 94000 },
	{ month: "Sep", current: 124000, previous: 98000 },
	{ month: "Oct", current: 129000, previous: 102000 },
	{ month: "Nov", current: 132000, previous: 106000 },
	{ month: "Dec", current: 138420, previous: 112000 },
];

// --------------------------------------------------------------- lead sources

export const leadSources = [
	{ source: "Inbound", leads: 543 },
	{ source: "Outbound", leads: 353 },
	{ source: "Referral", leads: 203 },
	{ source: "Events", leads: 123 },
	{ source: "Partners", leads: 62 },
];

// ---------------------------------------------------------------- deal growth

export const dealsCreated = [
	{ month: "May", deals: 3800 },
	{ month: "Jun", deals: 5900 },
	{ month: "Jul", deals: 5400 },
	{ month: "Aug", deals: 8100 },
	{ month: "Sep", deals: 7600 },
	{ month: "Oct", deals: 11200 },
];

// --------------------------------------------------------------- revenue won

/** Revenu gagne par jour, sur les 30 derniers jours (en dollars). */
export const dailyWon = [
	3200, 3600, 3100, 3900, 4200, 3800, 4600, 4300, 4100, 4900, 5200, 4800, 4400,
	5100, 5600, 5300, 4900, 5700, 6100, 5800, 6400, 6000, 6600, 7100, 6800, 7300,
	7900, 7500, 8200, 8800,
].map((won, i) => ({ day: `Oct ${i + 1}`, won }));

export const revenueWon = dailyWon.reduce((sum, d) => sum + d.won, 0);

// --------------------------------------------------------------- top accounts

export const topAccounts = [
	{
		name: "Finch Systems",
		plan: "Enterprise",
		value: 48320,
		change: 12,
		icon: "ph--crown",
		series: [4, 5, 4, 6, 7, 6, 8, 9],
	},
	{
		name: "Cobalt Health",
		plan: "Enterprise",
		value: 32410,
		change: 8,
		icon: "ph--buildings",
		series: [5, 4, 6, 5, 6, 7, 6, 8],
	},
	{
		name: "Northwind Labs",
		plan: "Mid-market",
		value: 21560,
		change: 5,
		icon: "ph--rocket",
		series: [3, 4, 4, 5, 4, 5, 6, 6],
	},
	{
		name: "Vertex Analytics",
		plan: "Mid-market",
		value: 12340,
		change: 3,
		icon: "ph--stack",
		series: [4, 3, 4, 4, 5, 4, 5, 5],
	},
	{
		name: "Acme Corp",
		plan: "Partners",
		value: 8920,
		change: 1,
		icon: "ph--gift",
		series: [3, 3, 4, 3, 4, 4, 3, 4],
	},
];

// ------------------------------------------------------------------- activity

export const activity = [
	{
		title: "New lead captured",
		meta: "Sarah Johnson · Inbound",
		time: "2h ago",
		icon: "ph--user-plus",
		tone: "bg-chart-2/12 text-chart-2",
	},
	{
		title: "Deal closed won",
		meta: "Finch · Platform · $96K",
		time: "4h ago",
		icon: "ph--handshake",
		tone: "bg-chart-3/14 text-chart-3",
	},
	{
		title: "Call logged",
		meta: "Leo Tanaka · Northwind Labs",
		time: "6h ago",
		icon: "ph--phone",
		tone: "bg-chart-1/12 text-chart-1",
	},
	{
		title: "Proposal sent",
		meta: "Cobalt Health · EHR rollout",
		time: "8h ago",
		icon: "ph--envelope",
		tone: "bg-chart-5/12 text-chart-5",
	},
];
