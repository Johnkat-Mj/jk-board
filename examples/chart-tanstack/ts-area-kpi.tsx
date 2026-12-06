import { TsAreaChart } from "@/components/jk/ts-area-chart";

const data = [
	{ day: "Nov 1", users: 3_120 },
	{ day: "Nov 4", users: 3_380 },
	{ day: "Nov 7", users: 3_290 },
	{ day: "Nov 10", users: 3_640 },
	{ day: "Nov 13", users: 3_910 },
	{ day: "Nov 16", users: 3_820 },
	{ day: "Nov 19", users: 4_260 },
	{ day: "Nov 22", users: 4_480 },
	{ day: "Nov 25", users: 4_390 },
	{ day: "Nov 28", users: 4_810 },
];

/** One series, a soft wash under a crisp line, the figure that matters on top. */
export const TsAreaKpi = () => (
	<TsAreaChart
		data={data}
		index="day"
		series={["users"]}
		config={{ users: { label: "Active users" } }}
		stacked={false}
		title="Active users"
		value="4,810"
		delta={{ value: 9.6, label: "vs last 30 days" }}
		ariaLabel="Daily active users in November"
		height={220}
		className="w-full"
	/>
);
