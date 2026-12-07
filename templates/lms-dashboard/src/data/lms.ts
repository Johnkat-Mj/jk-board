/** Sample data for the Lumen dashboard. The components hold no figures of their own. */

export const money = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0,
});

export const cents = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
});

const count = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

const duration = (seconds: number) => {
	const rounded = Math.round(seconds);
	const rest = String(rounded % 60).padStart(2, "0");
	return `${Math.floor(rounded / 60)}m ${rest}s`;
};

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
const mean = (values: number[]) => sum(values) / values.length;

export const user = {
	name: "Samuel Adeyemi",
	email: "samuel@lumen.academy",
	avatar: "/avatar.webp",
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
			{
				label: "Overview",
				icon: "hugeicons--home-01",
				href: "/",
				current: true,
			},
			{ label: "Courses", icon: "hugeicons--book-open-01", href: "#courses" },
			{
				label: "Assignments",
				icon: "hugeicons--note-edit",
				href: "#assignments",
				badge: "14",
			},
			{
				label: "Live sessions",
				icon: "hugeicons--video-01",
				href: "#sessions",
			},
			{
				label: "Certificates",
				icon: "hugeicons--certificate-01",
				href: "#certificates",
			},
		],
	},
	{
		title: "People",
		items: [
			{ label: "Students", icon: "hugeicons--user-group", href: "#students" },
			{ label: "Inbox", icon: "hugeicons--inbox", href: "#inbox", badge: "3" },
		],
	},
	{
		title: "School",
		items: [
			{ label: "Payouts", icon: "hugeicons--wallet-01", href: "#payouts" },
			{ label: "Settings", icon: "hugeicons--settings-01", href: "#settings" },
		],
	},
];

// ----------------------------------------------------------------- key figures

/** A period in days. Each one is compared with the same number of days before it. */
export const ranges = [
	{ id: "7", days: 7, label: "Last 7 days" },
	{ id: "14", days: 14, label: "Last 14 days" },
];

/** Four weeks of daily values, Sep 30 to Oct 27, oldest first. */
const daily = {
	revenue: [
		860, 890, 940, 610, 560, 980, 1040, 1010, 1120, 1060, 690, 640, 1150, 1210,
		1180, 1260, 1190, 760, 720, 1270, 1340, 1310, 1390, 1320, 850, 810, 1440,
		1520,
	],
	learners: [
		1500, 1545, 1547, 1041, 1072, 1557, 1654, 1665, 1651, 1643, 1170, 1158,
		1752, 1766, 1748, 1753, 1790, 1216, 1208, 1808, 1880, 1812, 1829, 1910,
		1283, 1315, 1943, 1944,
	],
	completions: [
		72, 71, 78, 54, 53, 83, 81, 84, 81, 81, 59, 58, 86, 93, 86, 86, 88, 63, 69,
		95, 95, 94, 106, 100, 69, 69, 99, 103,
	],
	/** Seconds per learner. */
	watchTime: [
		2300, 2184, 2298, 2516, 2575, 2217, 2280, 2243, 2258, 2248, 2476, 2413,
		2166, 2250, 2251, 2249, 2168, 2471, 2488, 2197, 2216, 2175, 2187, 2188,
		2386, 2477, 2212, 2095,
	],
};

const metrics = [
	{
		label: "Revenue",
		icon: "hugeicons--wallet-01",
		values: daily.revenue,
		total: sum,
		format: money.format,
	},
	{
		label: "Daily learners",
		icon: "hugeicons--user-group",
		values: daily.learners,
		total: mean,
		format: count.format,
	},
	{
		label: "Completions",
		icon: "hugeicons--certificate-01",
		values: daily.completions,
		total: sum,
		format: count.format,
	},
	{
		label: "Average watch time",
		icon: "hugeicons--clock-01",
		values: daily.watchTime,
		total: mean,
		format: duration,
	},
];

export type Kpi = {
	label: string;
	icon: string;
	value: string;
	/** Change in percent from the period before. */
	change: number;
	/** The 7-day average, so that quiet weekends do not hide the trend. */
	trend: number[];
};

export function getKpis(days: number): Kpi[] {
	return metrics.map(({ label, icon, values, total, format }) => {
		const now = total(values.slice(-days));
		const before = total(values.slice(-days * 2, -days));
		return {
			label,
			icon,
			value: format(now),
			change: (now / before - 1) * 100,
			trend: values
				.map((_, i) => mean(values.slice(Math.max(0, i - 6), i + 1)))
				.slice(-days),
		};
	});
}

// --------------------------------------------------------------------- revenue

const LAST_DAY = 27;
/** Share of each day's revenue that comes from subscriptions. */
const SUBSCRIPTION_SHARE = 0.28;

export function getRevenue(days: number) {
	const values = daily.revenue.slice(-days);
	const rows = values.map((value, i) => {
		const subscriptions = Math.round(value * SUBSCRIPTION_SHARE);
		return {
			day: `Oct ${LAST_DAY - days + 1 + i}`,
			courses: value - subscriptions,
			subscriptions,
		};
	});
	const best = Math.max(...values);
	return {
		rows,
		figures: [
			{ label: "Total", value: money.format(sum(values)) },
			{ label: "Daily average", value: money.format(mean(values)) },
			{
				label: `Best day, ${rows[values.indexOf(best)].day}`,
				value: money.format(best),
			},
		],
	};
}

// -------------------------------------------------------------------- sessions

export const week = {
	label: "Oct 26 – Nov 1",
	today: "tue",
	days: [
		{ id: "mon", short: "Mon", name: "Monday", date: 26 },
		{ id: "tue", short: "Tue", name: "Tuesday", date: 27 },
		{ id: "wed", short: "Wed", name: "Wednesday", date: 28 },
		{ id: "thu", short: "Thu", name: "Thursday", date: 29 },
		{ id: "fri", short: "Fri", name: "Friday", date: 30 },
		{ id: "sat", short: "Sat", name: "Saturday", date: 31 },
		{ id: "sun", short: "Sun", name: "Sunday", date: 1 },
	],
};

export const sessions = [
	{
		day: "tue",
		title: "Framer office hours",
		time: "5:00 PM",
		registered: 23,
		seats: 50,
		faces: ["/faces/amara.webp", "/faces/zoe.webp", "/faces/lina.webp"],
	},
	{
		day: "thu",
		title: "UX portfolio reviews",
		time: "4:00 PM",
		registered: 12,
		seats: 12,
		faces: ["/faces/daniel.webp", "/faces/grace.webp", "/faces/amara.webp"],
	},
	{
		day: "fri",
		title: "Design systems Q&A",
		time: "2:00 PM",
		registered: 31,
		seats: 80,
		faces: ["/faces/lina.webp", "/faces/daniel.webp", "/faces/zoe.webp"],
	},
];

// ----------------------------------------------------------------------- today

/** Today's schedule. Times are in minutes since midnight; `now` is fixed for the demo. */
export const today = {
	now: 16 * 60 + 32,
	/** The chapter shown first. */
	next: "office-hours",
	chapters: [
		{
			id: "grading",
			label: "Grading",
			title: "Grade assignments",
			action: "Open",
			icon: "hugeicons--note-edit",
			start: 9 * 60,
			end: 10 * 60 + 30,
		},
		{
			id: "recording",
			label: "Recording",
			title: "Record module 5",
			action: "Open",
			icon: "hugeicons--video-01",
			start: 10 * 60 + 30,
			end: 12 * 60 + 30,
		},
		{
			id: "video-fix",
			label: "Module 4 fix",
			title: "Fix module 4 video",
			action: "Open",
			icon: "hugeicons--wrench-01",
			start: 13 * 60,
			end: 15 * 60,
		},
		{
			id: "inbox",
			label: "Inbox",
			title: "Reply to students",
			action: "Open",
			icon: "hugeicons--inbox",
			start: 15 * 60,
			end: 17 * 60,
		},
		{
			id: "office-hours",
			label: "Office hours",
			title: "Framer office hours",
			action: "Start",
			icon: "ph--play-fill",
			start: 17 * 60,
			end: 18 * 60 + 30,
		},
	],
};

// --------------------------------------------------------------------- courses

export type CourseCoverName = "prototype" | "page" | "flow" | "components";

export const courses: {
	name: string;
	note: string;
	/** The course has a problem to fix. */
	issue?: boolean;
	/** Share of learners who finish the course, in percent. */
	completion: number;
	cover: CourseCoverName;
}[] = [
	{
		name: "Prototyping Masterclass",
		note: "Module 4 video won’t play",
		issue: true,
		completion: 41,
		cover: "prototype",
	},
	{
		name: "Senior Framer Designer",
		note: "1,204 learners this week",
		completion: 68,
		cover: "page",
	},
	{
		name: "UX Design Guideline",
		note: "86% pass the quiz",
		completion: 74,
		cover: "flow",
	},
	{
		name: "UI Design Systems",
		note: "In review for 2 days",
		completion: 63,
		cover: "components",
	},
];

// ------------------------------------------------------------------ enrolments

export const enrolments: {
	student: string;
	face: string;
	item: string;
	amount: number;
	/** The time of a paid enrolment, or its status. */
	detail: string;
}[] = [
	{
		student: "Amara Nkosi",
		face: "/faces/amara.webp",
		item: "Senior Framer Designer",
		amount: 172,
		detail: "4:30 PM",
	},
	{
		student: "Daniel Okoye",
		face: "/faces/daniel.webp",
		item: "All-access plan",
		amount: 29,
		detail: "4:26 PM",
	},
	{
		student: "Lina Haddad",
		face: "/faces/lina.webp",
		item: "UX Design Guideline",
		amount: 112,
		detail: "4:17 PM",
	},
	{
		student: "Grace Mensah",
		face: "/faces/grace.webp",
		item: "UI Design Systems",
		amount: -112,
		detail: "Refunded",
	},
];

// ---------------------------------------------------------------------- payout

export const payout = {
	date: "Nov 1",
	account: "4821",
	available: 3210.44,
	settling: 9269.56,
	settlingBy: "Oct 30",
};
