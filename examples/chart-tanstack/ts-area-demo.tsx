import { TsAreaChart } from "@/components/jk/ts-area-chart";

const data = [
	{ quarter: "Q1", core: 420, services: 180 },
	{ quarter: "Q2", core: 480, services: 240 },
	{ quarter: "Q3", core: 510, services: 310 },
	{ quarter: "Q4", core: 590, services: 380 },
];

export const TsAreaDemo = () => {
	return (
		<TsAreaChart
			data={data}
			index="quarter"
			series={["core", "services"]}
			config={{ core: { label: "Core" }, services: { label: "Services" } }}
			title="Revenue by business"
			description="Stacked per quarter, in thousands"
			ariaLabel="Revenue per quarter, core and services stacked"
			yFormat={(value) => `$${value}k`}
			className="w-full"
		/>
	);
};
