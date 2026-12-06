import { TsBarChart } from "@/components/jk/ts-bar-chart";

const data = [
	{ week: "W1", new: 182, returning: 410 },
	{ week: "W2", new: 214, returning: 438 },
	{ week: "W3", new: 196, returning: 452 },
	{ week: "W4", new: 251, returning: 471 },
	{ week: "W5", new: 238, returning: 489 },
	{ week: "W6", new: 276, returning: 502 },
	{ week: "W7", new: 301, returning: 524 },
	{ week: "W8", new: 289, returning: 548 },
];

/** Two parts of one total, stacked in each bar. */
export const TsBarStacked = () => (
	<TsBarChart
		data={data}
		index="week"
		series={["returning", "new"]}
		config={{
			returning: { label: "Returning" },
			new: { label: "New" },
		}}
		layout="stacked"
		title="Active customers"
		value="837"
		delta={{ value: 0.7, label: "vs last week" }}
		ariaLabel="Active customers per week, new and returning, stacked"
		height={240}
		className="w-full"
	/>
);
