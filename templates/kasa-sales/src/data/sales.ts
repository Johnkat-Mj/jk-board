/*
 * Donnees de la maquette « Template · Ventes » (Kasa), traduites en anglais.
 * Trimestre en cours : T4 2026, donnees au 15 nov. 2026, 10 h.
 */

// ------------------------------------------------------------------ formats

const usd = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0,
});

/** 222500 -> $222,500 */
export const money = (value: number) => usd.format(value);

/** 1409000 -> $1.41M, 45000 -> $45k, 6000 -> $6,000 */
export const shortMoney = (value: number) => {
	const abs = Math.abs(value);
	if (abs >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
	if (abs >= 1e4) return `$${Math.round(value / 1e3)}k`;
	return usd.format(value);
};

/** Axe des valeurs : 1.4M, 500k */
export const axisMoney = (value: number) => {
	if (value >= 1e6) return `${Number((value / 1e6).toFixed(1))}M`;
	if (value >= 1e3) return `${Math.round(value / 1e3)}k`;
	return String(value);
};

export const percent = (value: number) => `${Math.round(value)}%`;

// -------------------------------------------------------------------- shell

export const navItems = [
	{ to: "/", label: "Overview" },
	{ to: "/team", label: "Team" },
	{ to: "/deals", label: "Deals" },
	{ to: "/forecast", label: "Forecast" },
] as const;

export const dataStamp = "Data as of Nov 15, 2026, 10:00 AM";

export type FilterId = "period" | "region" | "team" | "rep";

export const filters: {
	id: FilterId;
	label: string;
	icon: string;
	options: string[];
}[] = [
	{
		id: "period",
		label: "Period",
		icon: "tabler--calendar",
		options: ["This quarter", "Last quarter", "This year"],
	},
	{
		id: "region",
		label: "Region",
		icon: "tabler--map-pin",
		options: [
			"All",
			"Central Africa",
			"East Africa",
			"Southern Africa",
			"West Africa",
		],
	},
	{
		id: "team",
		label: "Team",
		icon: "tabler--users",
		options: ["All", "Enterprise", "SMB"],
	},
	{
		id: "rep",
		label: "Rep",
		icon: "tabler--user",
		options: [
			"All",
			"Ana Ruiz",
			"Fatou Diop",
			"Grace Mbuyi",
			"Kofi Mensah",
			"Mutale Banda",
			"Peter Odhiambo",
			"Ruth Wanjiru",
			"Tomás Ilunga",
		],
	},
];

// ----------------------------------------------------------------- overview

export type Delta = {
	/** Deja formatee : « 28% », « 2 pt », « 12 d ». */
	value: string;
	direction: "up" | "down";
	/** Une baisse peut etre une bonne nouvelle (cycle de vente). */
	good: boolean;
};

export const hero = {
	label: "Revenue signed · Q4 2026",
	value: 1_409_000,
	delta: { value: "28%", direction: "up", good: true } satisfies Delta,
	goal: 2_710_000,
	attainment: 52,
	pace: 50,
	foot: "Expected pace on Nov 15: 50% · $1.30M left in 46 days",
};

export const kpis: {
	label: string;
	value: string;
	delta: Delta;
	spark: number[];
	sparkLabel: string;
}[] = [
	{
		label: "New deals",
		value: "99",
		delta: { value: "30%", direction: "up", good: true },
		spark: [13, 13, 16, 16, 20, 13, 8],
		sparkLabel: "New deals per week",
	},
	{
		label: "Average deal size",
		value: "$45k",
		delta: { value: "19%", direction: "up", good: true },
		spark: [9750, 74250, 62600, 54333, 48167, 14000, 20800],
		sparkLabel: "Average deal size per week",
	},
	{
		label: "Win rate",
		value: "37%",
		delta: { value: "2 pt", direction: "up", good: true },
		spark: [0.2, 0.286, 0.385, 0.643, 0.25, 0.375, 0.417],
		sparkLabel: "Win rate per week",
	},
	{
		label: "Median sales cycle",
		value: "36 days",
		delta: { value: "12 d", direction: "down", good: true },
		spark: [72.5, 28.5, 37, 32, 35, 44, 36],
		sparkLabel: "Median sales cycle per week",
	},
];

const weeks = [
	"Oct 1",
	"Oct 8",
	"Oct 15",
	"Oct 22",
	"Oct 29",
	"Nov 5",
	"Nov 12",
	"Nov 19",
	"Nov 26",
	"Dec 3",
	"Dec 10",
	"Dec 17",
	"Dec 24",
	"Dec 31",
];
const q4 = [19500, 316500, 629500, 1118500, 1263000, 1305000, 1409000];
const q3 = [
	265000, 514000, 698000, 901000, 946000, 1058500, 1103500, 1319000, 1394500,
	1839000, 1923000, 2259000, 2345000, 2345000,
];
const target = [
	206196, 412391, 618587, 824783, 1030978, 1237174, 1443370, 1649565, 1855761,
	2061957, 2268152, 2474348, 2680543, 2710000,
];

/** Cumul hebdomadaire. Le T4 s'arrete a la derniere semaine ecoulee. */
export const cumulative = weeks.map((week, i) => ({
	week,
	current: q4[i] ?? null,
	previous: q3[i],
	target: target[i],
}));

export const funnel = [
	{ label: "Qualified", count: 99, amount: 3_987_500 },
	{ label: "Discovery", count: 79, amount: 3_046_000 },
	{ label: "Proposal", count: 47, amount: 1_561_500 },
	{ label: "Negotiation", count: 25, amount: 885_500 },
	{ label: "Won", count: 11, amount: 274_500 },
];

export const quota = [
	{ name: "Ana Ruiz", signed: "$145k", value: 27.9 },
	{ name: "Grace Mbuyi", signed: "$168k", value: 35.6 },
	{ name: "Tomás Ilunga", signed: "$252k", value: 100.6 },
	{ name: "Peter Odhiambo", signed: "$253k", value: 61.6 },
	{ name: "Ruth Wanjiru", signed: "$86k", value: 41 },
	{ name: "Mutale Banda", signed: "$173k", value: 48.1 },
	{ name: "Kofi Mensah", signed: "$206k", value: 68.7 },
	{ name: "Fatou Diop", signed: "$128k", value: 67.1 },
];

export type Part = { label: string; value: number };

export const byRegion: Part[] = [
	{ label: "Central Africa", value: 564000 },
	{ label: "East Africa", value: 338500 },
	{ label: "Southern Africa", value: 173000 },
	{ label: "West Africa", value: 333500 },
];

export const byChannel: Part[] = [
	{ label: "Direct sales", value: 865000 },
	{ label: "Partners", value: 337000 },
	{ label: "Inbound", value: 178000 },
	{ label: "Referral", value: 29000 },
];

// -------------------------------------------------------------------- deals

export type Stage = "Negotiation" | "Proposal";

export type Deal = {
	id: string;
	account: string;
	product: string;
	rep: string;
	stage: Stage;
	amount: number;
	close: string;
	channel: string;
	/** Jours depuis le dernier contact. */
	lastContact: number;
	/** Sans contact depuis trop longtemps : a relancer. */
	stale: boolean;
};

export const closingSummary = "31 open deals · $1.60M at stake";

export const closingDeals: Deal[] = [
	{
		id: "A-1857",
		account: "Baobab Energy",
		product: "Rollout to 43 sites",
		rep: "Ana Ruiz",
		stage: "Negotiation",
		amount: 222500,
		close: "Nov 19",
		channel: "Inbound",
		lastContact: 18,
		stale: true,
	},
	{
		id: "A-1989",
		account: "Mombasa Ports",
		product: "Renewal",
		rep: "Ana Ruiz",
		stage: "Negotiation",
		amount: 206000,
		close: "Nov 18",
		channel: "Direct sales",
		lastContact: 9,
		stale: false,
	},
	{
		id: "A-1893",
		account: "Sahel Textiles",
		product: "Offline module",
		rep: "Peter Odhiambo",
		stage: "Negotiation",
		amount: 184000,
		close: "Nov 24",
		channel: "Partners",
		lastContact: 9,
		stale: false,
	},
	{
		id: "A-1878",
		account: "Baobab Energy",
		product: "Payment terminals",
		rep: "Mutale Banda",
		stage: "Negotiation",
		amount: 161500,
		close: "Nov 30",
		channel: "Direct sales",
		lastContact: 9,
		stale: false,
	},
	{
		id: "A-1983",
		account: "Simba Distribution",
		product: "Renewal",
		rep: "Kofi Mensah",
		stage: "Negotiation",
		amount: 127500,
		close: "Nov 16",
		channel: "Referral",
		lastContact: 7,
		stale: false,
	},
	{
		id: "A-1864",
		account: "Bantu Software",
		product: "Payment terminals",
		rep: "Peter Odhiambo",
		stage: "Negotiation",
		amount: 105500,
		close: "Nov 16",
		channel: "Inbound",
		lastContact: 0,
		stale: false,
	},
	{
		id: "A-1877",
		account: "Umoja Insurance",
		product: "Mobile payments",
		rep: "Ana Ruiz",
		stage: "Negotiation",
		amount: 58000,
		close: "Nov 22",
		channel: "Partners",
		lastContact: 14,
		stale: false,
	},
];

export const recentResults: {
	id: string;
	rep: string;
	outcome: "won" | "lost";
	account: string;
	amount: string;
	date: string;
}[] = [
	{
		id: "A-1976",
		rep: "Ana Ruiz",
		outcome: "lost",
		account: "Lagos Mart",
		amount: "$14k",
		date: "Nov 15",
	},
	{
		id: "A-1990",
		rep: "Tomás Ilunga",
		outcome: "lost",
		account: "Atlas Pharmacies",
		amount: "$6,000",
		date: "Nov 15",
	},
	{
		id: "A-1991",
		rep: "Ruth Wanjiru",
		outcome: "won",
		account: "Kivu Logistics",
		amount: "$18k",
		date: "Nov 15",
	},
	{
		id: "A-1953",
		rep: "Tomás Ilunga",
		outcome: "won",
		account: "Simba Distribution",
		amount: "$32k",
		date: "Nov 14",
	},
	{
		id: "A-2013",
		rep: "Tomás Ilunga",
		outcome: "lost",
		account: "Zambezi Freight",
		amount: "$5,500",
		date: "Nov 14",
	},
	{
		id: "A-1916",
		rep: "Peter Odhiambo",
		outcome: "won",
		account: "Lualaba Mining",
		amount: "$15k",
		date: "Nov 13",
	},
	{
		id: "A-1960",
		rep: "Fatou Diop",
		outcome: "lost",
		account: "Copperbelt Motors",
		amount: "$6,000",
		date: "Nov 13",
	},
];

const deal = (
	id: string,
	account: string,
	product: string,
	rep: string,
	stage: Stage,
	amount: number,
	close: string,
	channel: string,
	lastContact: number,
	stale = false,
): Deal => ({
	id,
	account,
	product,
	rep,
	stage,
	amount,
	close,
	channel,
	lastContact,
	stale,
});

export const dealsSummary =
	"All open deals, whatever the period. 96 results · $4.85M";

export const dealTabs = [
	{ id: "open", label: "Open", count: 96 },
	{ id: "won", label: "Won" },
	{ id: "lost", label: "Lost" },
	{ id: "all", label: "All" },
] as const;

export const openDeals: Deal[] = [
	deal(
		"A-1864",
		"Bantu Software",
		"Payment terminals",
		"Peter Odhiambo",
		"Negotiation",
		105500,
		"Nov 16, 2026",
		"Inbound",
		0,
	),
	deal(
		"A-1983",
		"Simba Distribution",
		"Renewal",
		"Kofi Mensah",
		"Negotiation",
		127500,
		"Nov 16, 2026",
		"Referral",
		7,
	),
	deal(
		"A-1977",
		"Lualaba Mining",
		"ERP integration",
		"Grace Mbuyi",
		"Negotiation",
		58000,
		"Nov 17, 2026",
		"Inbound",
		22,
		true,
	),
	deal(
		"A-1964",
		"Nyota Health",
		"Advanced reporting",
		"Fatou Diop",
		"Negotiation",
		27000,
		"Nov 18, 2026",
		"Direct sales",
		14,
	),
	deal(
		"A-1989",
		"Mombasa Ports",
		"Renewal",
		"Ana Ruiz",
		"Negotiation",
		206000,
		"Nov 18, 2026",
		"Direct sales",
		9,
	),
	deal(
		"A-1857",
		"Baobab Energy",
		"Rollout to 43 sites",
		"Ana Ruiz",
		"Negotiation",
		222500,
		"Nov 19, 2026",
		"Inbound",
		18,
		true,
	),
	deal(
		"A-1914",
		"Kampala Cargo",
		"Offline module",
		"Grace Mbuyi",
		"Negotiation",
		37500,
		"Nov 19, 2026",
		"Partners",
		5,
	),
	deal(
		"A-2027",
		"Rubis Pharma",
		"Rollout to 15 sites",
		"Fatou Diop",
		"Negotiation",
		4000,
		"Nov 20, 2026",
		"Direct sales",
		7,
	),
	deal(
		"A-2035",
		"Kasai Water",
		"Registers for 18 stores",
		"Tomás Ilunga",
		"Proposal",
		21000,
		"Nov 20, 2026",
		"Inbound",
		21,
		true,
	),
	deal(
		"A-1898",
		"Volta Agro",
		"Rollout to 32 sites",
		"Kofi Mensah",
		"Negotiation",
		14500,
		"Nov 21, 2026",
		"Referral",
		25,
		true,
	),
	deal(
		"A-1924",
		"Savanna Pay",
		"Advanced reporting",
		"Grace Mbuyi",
		"Negotiation",
		19000,
		"Nov 21, 2026",
		"Referral",
		14,
	),
	deal(
		"A-1933",
		"Goma Fresh",
		"Rollout to 6 sites",
		"Peter Odhiambo",
		"Negotiation",
		38500,
		"Nov 21, 2026",
		"Partners",
		9,
	),
];

// --------------------------------------------------------------------- team

export const teamSummary = [
	{ label: "Signed", value: "$1.41M" },
	{ label: "Quota to date", value: "$2.71M" },
	{ label: "Attainment", value: "52%" },
	{ label: "Reps above quota", value: "1 of 8" },
	{ label: "Open pipeline", value: "$4.85M" },
];

export const team: {
	name: string;
	segment: "Enterprise" | "SMB";
	region: string;
	signed: number;
	quota: number;
	attainment: number;
	won: number;
	avgDeal: string;
	winRate: string;
	cycle: string;
	pipeline: string;
}[] = [
	{
		name: "Tomás Ilunga",
		segment: "SMB",
		region: "Central Africa",
		signed: 251500,
		quota: 250000,
		attainment: 100.6,
		won: 10,
		avgDeal: "$25k",
		winRate: "53%",
		cycle: "30 d",
		pipeline: "$292k",
	},
	{
		name: "Kofi Mensah",
		segment: "Enterprise",
		region: "West Africa",
		signed: 206000,
		quota: 300000,
		attainment: 68.7,
		won: 1,
		avgDeal: "$206k",
		winRate: "33%",
		cycle: "79 d",
		pipeline: "$629k",
	},
	{
		name: "Fatou Diop",
		segment: "SMB",
		region: "West Africa",
		signed: 127500,
		quota: 190000,
		attainment: 67.1,
		won: 7,
		avgDeal: "$18k",
		winRate: "54%",
		cycle: "36 d",
		pipeline: "$128k",
	},
	{
		name: "Peter Odhiambo",
		segment: "Enterprise",
		region: "East Africa",
		signed: 252500,
		quota: 410000,
		attainment: 61.6,
		won: 4,
		avgDeal: "$63k",
		winRate: "44%",
		cycle: "58 d",
		pipeline: "$1.08M",
	},
	{
		name: "Mutale Banda",
		segment: "Enterprise",
		region: "Southern Africa",
		signed: 173000,
		quota: 360000,
		attainment: 48.1,
		won: 1,
		avgDeal: "$173k",
		winRate: "13%",
		cycle: "44 d",
		pipeline: "$478k",
	},
	{
		name: "Ruth Wanjiru",
		segment: "SMB",
		region: "East Africa",
		signed: 86000,
		quota: 210000,
		attainment: 41,
		won: 4,
		avgDeal: "$22k",
		winRate: "40%",
		cycle: "21.5 d",
		pipeline: "$98k",
	},
	{
		name: "Grace Mbuyi",
		segment: "Enterprise",
		region: "Central Africa",
		signed: 167500,
		quota: 470000,
		attainment: 35.6,
		won: 2,
		avgDeal: "$84k",
		winRate: "20%",
		cycle: "64 d",
		pipeline: "$797k",
	},
	{
		name: "Ana Ruiz",
		segment: "Enterprise",
		region: "Central Africa",
		signed: 145000,
		quota: 520000,
		attainment: 27.9,
		won: 2,
		avgDeal: "$73k",
		winRate: "18%",
		cycle: "76.5 d",
		pipeline: "$1.36M",
	},
];

// ----------------------------------------------------------------- forecast

export const forecastNote =
	"Forecasts always cover the current quarter (Q4 2026, closing Dec 31). Region, team and rep filters apply.";

export const forecastNumbers: {
	label: string;
	value: string;
	note?: string;
	good?: boolean;
}[] = [
	{ label: "Target", value: "$2.71M" },
	{
		label: "Projection (signed + commit)",
		value: "$2.77M",
		note: "102% of target",
		good: true,
	},
	{ label: "With best case", value: "$3.86M", note: "142%" },
	{ label: "Early pipeline", value: "$734k", note: "not counted" },
];

export const coverage: Part[] = [
	{ label: "Signed", value: 1_409_000 },
	{ label: "Commit (negotiation)", value: 1_356_000 },
	{ label: "Best case (proposal)", value: 1_091_000 },
	{ label: "Still to find", value: 0 },
];

export const forecast: {
	name: string;
	signed: number;
	commit: number;
	best: number;
	quota: number;
	projection: number;
}[] = [
	{
		name: "Ana Ruiz",
		signed: 145000,
		commit: 435500,
		best: 317500,
		quota: 520000,
		projection: 580500,
	},
	{
		name: "Grace Mbuyi",
		signed: 167500,
		commit: 226000,
		best: 76000,
		quota: 470000,
		projection: 393500,
	},
	{
		name: "Tomás Ilunga",
		signed: 251500,
		commit: 0,
		best: 161500,
		quota: 250000,
		projection: 251500,
	},
	{
		name: "Peter Odhiambo",
		signed: 252500,
		commit: 328000,
		best: 278000,
		quota: 410000,
		projection: 580500,
	},
	{
		name: "Ruth Wanjiru",
		signed: 86000,
		commit: 31500,
		best: 4000,
		quota: 210000,
		projection: 117500,
	},
	{
		name: "Mutale Banda",
		signed: 173000,
		commit: 161500,
		best: 26500,
		quota: 360000,
		projection: 334500,
	},
	{
		name: "Kofi Mensah",
		signed: 206000,
		commit: 142500,
		best: 198500,
		quota: 300000,
		projection: 348500,
	},
	{
		name: "Fatou Diop",
		signed: 127500,
		commit: 31000,
		best: 29000,
		quota: 190000,
		projection: 158500,
	},
];

/** Initiales d'un nom : « Peter Odhiambo » -> « PO ». */
export const initials = (name: string) =>
	name
		.split(" ")
		.map((part) => part[0])
		.join("")
		.slice(0, 2);
