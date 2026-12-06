import { TsLineChart } from "@/components/jk/ts-line-chart";

const data = [
	{ month: "Jan", current: 18.2, previous: 15.1 },
	{ month: "Feb", current: 19.6, previous: 15.8 },
	{ month: "Mar", current: 21.4, previous: 16.9 },
	{ month: "Apr", current: 20.8, previous: 17.4 },
	{ month: "May", current: 23.9, previous: 18.2 },
	{ month: "Jun", current: 25.1, previous: 19.6 },
	{ month: "Jul", current: 24.6, previous: 20.3 },
	{ month: "Aug", current: 27.8, previous: 21.1 },
];

const pct = (value: number) => `${value.toFixed(1)}%`;

/** This year against the last one, drawn as a quieter dashed line. */
export const TsLineCompare = () => (
	<TsLineChart
		data={data}
		index="month"
		series={["current", "previous"]}
		compare={["previous"]}
		config={{
			current: { label: "2026" },
			previous: { label: "2025", color: "var(--muted-foreground)" },
		}}
		title="Conversion rate"
		value="27.8%"
		delta={{ value: 31.8, label: "vs August 2025" }}
		ariaLabel="Monthly conversion rate in 2026 compared with 2025"
		yFormat={pct}
		height={240}
		className="w-full"
	/>
);
