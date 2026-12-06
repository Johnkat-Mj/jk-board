/**
 * Donnees de demonstration du dashboard Lumen (espace instructeur). Les
 * composants n'ont aucun chiffre en dur.
 */

export const money = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0,
});

export const cents = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
});

export const numberFormat = new Intl.NumberFormat("en-US");

export const initials = (name: string) =>
	name
		.split(" ")
		.map((part) => part[0])
		.join("")
		.slice(0, 2)
		.toUpperCase();

export const user = {
	name: "Kurt Cobain",
	email: "kurt@lumen.academy",
	role: "Owner",
	avatar: "/avatar.webp",
};

export const schools = [
	{ id: "lumen", name: "Lumen Academy", kind: "Workspace" },
	{ id: "studio", name: "Design Studio", kind: "Workspace" },
];

export const period = {
	label: "Oct 1 – 27, 2026",
	compare: "compared with Sep 1 – 27",
};

// ------------------------------------------------------------------ navigation

export type NavItem = {
	label: string;
	icon: string;
	href: string;
	badge?: string;
	current?: boolean;
};

export const navGroups: { title: string; items: NavItem[] }[] = [
	{
		title: "Teaching",
		items: [
			{ label: "Home", icon: "hugeicons--home-01", href: "/", current: true },
			{ label: "Courses", icon: "hugeicons--book-open-01", href: "#courses" },
			{ label: "Students", icon: "hugeicons--user-group", href: "#students" },
			{
				label: "Assignments",
				icon: "hugeicons--note-edit",
				href: "#assignments",
				badge: "14",
			},
			{
				label: "Quizzes",
				icon: "hugeicons--bubble-chat-question",
				href: "#quizzes",
			},
			{ label: "Inbox", icon: "hugeicons--inbox", href: "#inbox", badge: "3" },
		],
	},
	{
		title: "Setup",
		items: [
			{ label: "Payouts", icon: "hugeicons--wallet-01", href: "#payouts" },
			{
				label: "Certificates",
				icon: "hugeicons--certificate-01",
				href: "#certificates",
			},
			{
				label: "Integrations",
				icon: "hugeicons--plug-01",
				href: "#integrations",
			},
		],
	},
];

// ------------------------------------------------------------------------ KPI

export type Kpi = {
	label: string;
	value: string;
	/** Variation en % par rapport a la periode precedente. */
	change: number;
	/** Une baisse est-elle une bonne nouvelle ? */
	invert?: boolean;
	previous: string;
	icon: string;
	/** Hauteurs (0-1) des barres de la mini-tendance, la derniere est la periode en cours. */
	trend: number[];
};

export const kpis: Kpi[] = [
	{
		label: "Revenue",
		value: "$29,390",
		change: 16.0,
		previous: "$25,336 in September",
		icon: "hugeicons--dollar-circle",
		trend: [0.35, 0.45, 0.4, 0.55, 0.6, 0.7, 1],
	},
	{
		label: "Active learners",
		value: "15,799",
		change: 12.0,
		previous: "14,106 in September",
		icon: "hugeicons--user-group",
		trend: [0.4, 0.5, 0.45, 0.6, 0.65, 0.75, 1],
	},
	{
		label: "Completions",
		value: "2,184",
		change: 8.4,
		previous: "2,015 in September",
		icon: "hugeicons--checkmark-badge-01",
		trend: [0.5, 0.45, 0.6, 0.55, 0.7, 0.8, 1],
	},
	{
		label: "Avg. watch time",
		value: "38m 12s",
		change: -4.1,
		previous: "39m 50s in September",
		icon: "hugeicons--clock-01",
		trend: [0.9, 1, 0.85, 0.95, 0.9, 0.85, 0.8],
	},
];

// -------------------------------------------------------------------- revenue

/** Revenu par jour sur la periode (en dollars). */
export const dailyRevenue = [
	620, 740, 810, 690, 880, 1020, 960, 540, 610, 930, 1080, 1150, 990, 1210,
	1260, 720, 780, 1190, 1240, 1320, 1280, 1390, 860, 900, 1410, 1460, 1520,
].map((revenue, i) => ({ day: `Oct ${i + 1}`, revenue }));

export const avgDailyRevenue = Math.round(
	dailyRevenue.reduce((sum, d) => sum + d.revenue, 0) / dailyRevenue.length,
);

// ------------------------------------------------------------- course health

export type CourseState = "live" | "review" | "draft" | "attention";

export const courseHealth: {
	name: string;
	meta: string;
	icon: string;
	state: CourseState;
	label: string;
}[] = [
	{
		name: "Senior Framer Designer",
		meta: "1,204 learners this week",
		icon: "hugeicons--video-01",
		state: "live",
		label: "Live",
	},
	{
		name: "UX Design Guideline",
		meta: "Quiz pass rate 86%",
		icon: "hugeicons--book-open-01",
		state: "live",
		label: "Live",
	},
	{
		name: "UI Design Systems",
		meta: "Awaiting review · 2 days",
		icon: "hugeicons--document-validation",
		state: "review",
		label: "In review",
	},
	{
		name: "Prototyping Masterclass",
		meta: "Module 4 video · 12 reports",
		icon: "hugeicons--alert-circle",
		state: "attention",
		label: "1 issue",
	},
];

export const issues = courseHealth.filter(
	(c) => c.state === "attention",
).length;

// --------------------------------------------------------------- enrollments

export type EnrollmentStatus = "Paid" | "Refunded" | "Pending";

export const enrollments: {
	student: string;
	course: string;
	plan: string;
	amount: number;
	status: EnrollmentStatus;
	time: string;
}[] = [
	{
		student: "Melissa Ann",
		course: "Senior Framer Designer",
		plan: "One-time",
		amount: 172,
		status: "Paid",
		time: "4:30 PM",
	},
	{
		student: "Leo Schneider",
		course: "All-access",
		plan: "Subscription",
		amount: 29,
		status: "Paid",
		time: "4:26 PM",
	},
	{
		student: "Eduard Bailey",
		course: "UX Design Guideline",
		plan: "One-time",
		amount: 112,
		status: "Paid",
		time: "4:17 PM",
	},
	{
		student: "Charlotte May",
		course: "Webflow for Designers",
		plan: "Refund",
		amount: -112,
		status: "Refunded",
		time: "3:58 PM",
	},
	{
		student: "Scott Christopher",
		course: "UI Design Systems",
		plan: "One-time",
		amount: 112,
		status: "Pending",
		time: "3:41 PM",
	},
];

// -------------------------------------------------------------------- payout

export const payout = {
	next: 12480,
	date: "Nov 1",
	account: "4821",
	available: 3210.44,
	settling: 9269.56,
	settlingBy: "Oct 30",
};
