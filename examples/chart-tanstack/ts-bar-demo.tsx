import { TsBarChart } from "@/components/jk/ts-bar-chart";

const data = [
	{ day: "Mon", new: 24, returning: 40 },
	{ day: "Tue", new: 32, returning: 52 },
	{ day: "Wed", new: 28, returning: 47 },
	{ day: "Thu", new: 41, returning: 55 },
	{ day: "Fri", new: 36, returning: 61 },
];

export const TsBarDemo = () => {
	return (
		<TsBarChart
			data={data}
			index="day"
			series={["new", "returning"]}
			config={{ new: { label: "New" }, returning: { label: "Returning" } }}
			title="Orders per weekday"
			description="New and returning customers"
			ariaLabel="Orders per weekday, new and returning customers"
			className="w-full"
		/>
	);
};
