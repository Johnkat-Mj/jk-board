import { TsBarChart } from "@/components/jk/ts-bar-chart";

const data = [
	{ month: "Apr", signups: 1_240 },
	{ month: "May", signups: 1_410 },
	{ month: "Jun", signups: 1_380 },
	{ month: "Jul", signups: 1_620 },
	{ month: "Aug", signups: 1_750 },
	{ month: "Sep", signups: 1_930 },
	{ month: "Oct", signups: 2_080 },
	{ month: "Nov", signups: 2_210 },
	{ month: "Dec", signups: 2_360 },
];

/** The last three months are a projection: pale bars with a dashed outline. */
export const TsBarForecast = () => (
	<TsBarChart
		data={data}
		index="month"
		series={["signups"]}
		config={{ signups: { label: "Sign-ups" } }}
		forecast={3}
		title="Sign-ups"
		description="October to December are projected"
		ariaLabel="Monthly sign-ups, the last three months projected"
		height={240}
		className="w-full"
	/>
);
