import { TsPieChart } from "@/components/jk/ts-pie-chart";

const data = [
	{ source: "Direct", visits: 412 },
	{ source: "Search", visits: 318 },
	{ source: "Social", visits: 190 },
	{ source: "Referral", visits: 96 },
];

export const TsPieDemo = () => {
	return (
		<TsPieChart
			data={data}
			name="source"
			value="visits"
			title="Traffic sources"
			description="Visits this month"
			ariaLabel="Visits by traffic source"
			className="w-full"
		/>
	);
};
