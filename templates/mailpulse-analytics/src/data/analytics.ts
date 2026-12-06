/**
 * Donnees de demonstration de la page Analytics.
 *
 * Tout ce que la page affiche vient d'ici : les composants ne contiennent
 * aucun chiffre en dur. Pour brancher une vraie source, remplacer ces
 * constantes par le resultat d'un loader de route.
 */

export const numberFormat = new Intl.NumberFormat("en-US");

/** Nombre signe : « +1,146 », « −212 » (vrai signe moins). */
export const signed = (value: number) =>
	`${value >= 0 ? "+" : "−"}${numberFormat.format(Math.abs(value))}`;

// ------------------------------------------------------------------ navigation

export type NavItem = {
	label: string;
	icon: string;
	href: string;
	badge?: string;
	current?: boolean;
};

export type NavGroup = { title: string; items: NavItem[] };

export const navGroups: NavGroup[] = [
	{
		title: "Main menu",
		items: [
			{ label: "Overview", icon: "ph--squares-four-fill", href: "#" },
			{ label: "Audience", icon: "ph--users", href: "#" },
			{ label: "Campaigns", icon: "ph--paper-plane-tilt", href: "#" },
			{ label: "Content", icon: "ph--file-text", href: "#" },
			{ label: "Engagement", icon: "ph--chart-line-up", href: "#" },
			{ label: "Revenue", icon: "ph--wallet", href: "#" },
		],
	},
	{
		title: "Manage",
		items: [
			{
				label: "Subscribers",
				icon: "ph--user-list",
				href: "#",
				badge: "18.4k",
			},
			{ label: "Automations", icon: "ph--lightning", href: "#" },
			{ label: "Segments", icon: "ph--funnel", href: "#" },
			{ label: "Integrations", icon: "ph--plugs", href: "#" },
		],
	},
	{
		title: "Resources",
		items: [
			{ label: "Analytics", icon: "ph--chart-bar", href: "/", current: true },
			{ label: "Reports", icon: "ph--file-text", href: "#" },
			{ label: "Learn", icon: "ph--heart", href: "#" },
		],
	},
	{
		title: "Settings",
		items: [
			{ label: "Help Center", icon: "ph--question", href: "#" },
			{ label: "System Settings", icon: "ph--gear-six", href: "#" },
		],
	},
];

// ------------------------------------------------------------------------ KPI

export type Kpi = {
	label: string;
	value: string;
	/** Variation en pourcentage par rapport a la periode precedente. */
	change: number;
	/** Classe de la pastille : un palier --chart-n du theme. */
	dot: string;
};

export const kpis: Kpi[] = [
	{ label: "Subscribers", value: "18,420", change: 8.2, dot: "bg-chart-1" },
	{ label: "Open rate", value: "47.8%", change: 3.1, dot: "bg-chart-2" },
	{ label: "Click rate", value: "18.6%", change: 1.9, dot: "bg-chart-3" },
	{ label: "Revenue", value: "$8,460", change: 5.8, dot: "bg-chart-4" },
];

// ------------------------------------------------------------ subscribers

export type MonthlySubscribers = {
	month: string;
	current: number;
	previous: number;
};

export const monthlySubscribers: MonthlySubscribers[] = [
	{ month: "Jan", current: 11800, previous: 8200 },
	{ month: "Feb", current: 12300, previous: 9200 },
	{ month: "Mar", current: 13100, previous: 9400 },
	{ month: "Apr", current: 13600, previous: 9700 },
	{ month: "May", current: 14000, previous: 10000 },
	{ month: "Jun", current: 14400, previous: 10300 },
	{ month: "Jul", current: 15200, previous: 10500 },
	{ month: "Aug", current: 16100, previous: 11100 },
	{ month: "Sep", current: 17100, previous: 11400 },
	{ month: "Oct", current: 17500, previous: 11800 },
	{ month: "Nov", current: 18000, previous: 12000 },
	{ month: "Dec", current: 18420, previous: 12300 },
];

/** Abonnes representes par une case de la matrice. */
export const subscribersPerCell = 2000;
/** Hauteur de la matrice : 10 cases, soit 20k abonnes. */
export const subscriberCells = 10;

export const subscriberAnnotation = { month: "Jul", label: "Referral program" };

// -------------------------------------------------------- retention by cohort

export type Cohort = {
	cohort: string;
	readers: number;
	/** Retention en %, du mois 0 au dernier mois ecoule. */
	retention: number[];
};

export const cohortMonths = 6;

export const cohorts: Cohort[] = [
	{ cohort: "Jul 2026", readers: 1620, retention: [100, 84, 76, 71, 67, 64] },
	{ cohort: "Aug 2026", readers: 1240, retention: [100, 86, 78, 73, 69] },
	{ cohort: "Sep 2026", readers: 1180, retention: [100, 88, 81, 75] },
	{ cohort: "Oct 2026", readers: 1090, retention: [100, 87, 79] },
	{ cohort: "Nov 2026", readers: 1050, retention: [100, 91] },
	{ cohort: "Dec 2026", readers: 870, retention: [100] },
];

export const cohortInsight =
	"Month-1 retention is up from 84% to 91% since the referral program launched in July.";

// ---------------------------------------------------------- growth breakdown

export type GrowthItem = { label: string; value: number };

export const growthPeriod = "Last 30 days, Nov 23 – Dec 22.";

export const growthBreakdown: GrowthItem[] = [
	{ label: "New subscribers", value: 1146 },
	{ label: "Reactivated", value: 88 },
	{ label: "Unsubscribed", value: -212 },
	{ label: "Bounced", value: -22 },
];

export const netGrowth = growthBreakdown.reduce((sum, g) => sum + g.value, 0);
