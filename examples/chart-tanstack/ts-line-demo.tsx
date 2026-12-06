import { TsLineChart } from "@/components/jk/ts-line-chart";

const data = [
	{ month: "Jan", desktop: 186, mobile: 80 },
	{ month: "Feb", desktop: 305, mobile: 200 },
	{ month: "Mar", desktop: 237, mobile: 120 },
	{ month: "Apr", desktop: 273, mobile: 190 },
	{ month: "May", desktop: 209, mobile: 130 },
	{ month: "Jun", desktop: 314, mobile: 240 },
];

export const TsLineDemo = () => {
	return (
		<TsLineChart
			data={data}
			index="month"
			series={["desktop", "mobile"]}
			config={{ desktop: { label: "Desktop" }, mobile: { label: "Mobile" } }}
			title="Monthly visitors"
			description="January – June 2026"
			ariaLabel="Visitors per month, desktop and mobile"
			className="w-full"
		/>
	);
};
