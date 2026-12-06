import { TsBarChart } from "@/components/jk/ts-bar-chart";

const data = [
	{ month: "Jan", revenue: 42_100 },
	{ month: "Feb", revenue: 48_600 },
	{ month: "Mar", revenue: 45_300 },
	{ month: "Apr", revenue: 56_900 },
	{ month: "May", revenue: 61_200 },
	{ month: "Jun", revenue: 58_400 },
	{ month: "Jul", revenue: 66_800 },
	{ month: "Aug", revenue: 71_500 },
	{ month: "Sep", revenue: 69_900 },
	{ month: "Oct", revenue: 78_200 },
	{ month: "Nov", revenue: 84_700 },
	{ month: "Dec", revenue: 94_200 },
];

const usd = (value: number) => `$${(value / 1000).toFixed(1)}k`;

/** One month carries the color, the others step back. */
export const TsBarHighlight = () => (
	<TsBarChart
		data={data}
		index="month"
		series={["revenue"]}
		config={{ revenue: { label: "Revenue" } }}
		highlight="Dec"
		title="Revenue"
		value="$94,200"
		delta={{ value: 11.2, label: "vs November" }}
		ariaLabel="Monthly revenue in 2026, December highlighted"
		yFormat={usd}
		height={240}
		className="w-full"
	/>
);
