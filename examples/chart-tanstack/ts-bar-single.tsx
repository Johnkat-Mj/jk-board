import { TsBarChart } from "@/components/jk/ts-bar-chart";

const data = [
	{ browser: "Chrome", visitors: 275 },
	{ browser: "Safari", visitors: 200 },
	{ browser: "Firefox", visitors: 187 },
	{ browser: "Edge", visitors: 173 },
	{ browser: "Other", visitors: 90 },
];

export const TsBarSingle = () => {
	return (
		<TsBarChart
			data={data}
			index="browser"
			series={["visitors"]}
			config={{ visitors: { label: "Visitors" } }}
			title="Visitors by browser"
			description="Last 30 days"
			ariaLabel="Visitors by browser"
			className="w-full"
		/>
	);
};
