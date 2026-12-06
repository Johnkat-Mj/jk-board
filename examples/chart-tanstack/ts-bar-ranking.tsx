import { TsBarChart } from "@/components/jk/ts-bar-chart";

const data = [
	{ source: "Organic search", visits: 18_420 },
	{ source: "Direct", visits: 12_960 },
	{ source: "Newsletter", visits: 8_310 },
	{ source: "Social", visits: 5_740 },
	{ source: "Referral", visits: 3_180 },
];

/** A ranking reads best lying down, with the value at the end of each bar. */
export const TsBarRanking = () => (
	<TsBarChart
		data={data}
		index="source"
		series={["visits"]}
		config={{ visits: { label: "Visits" } }}
		orientation="horizontal"
		valueLabels
		title="Traffic sources"
		description="Visits in the last 30 days"
		ariaLabel="Visits per traffic source over the last 30 days"
		height={220}
		className="w-full"
	/>
);
