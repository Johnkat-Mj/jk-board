import { TsBarChart } from "@/components/jk/ts-bar-chart";

const data = [
	{ month: "Jan", subscriptions: 18400, services: 7200, addons: 3100 },
	{ month: "Feb", subscriptions: 19100, services: 6800, addons: 3400 },
	{ month: "Mar", subscriptions: 20300, services: 8100, addons: 3900 },
	{ month: "Apr", subscriptions: 21200, services: 7600, addons: 4200 },
	{ month: "May", subscriptions: 22600, services: 8900, addons: 4600 },
	{ month: "Jun", subscriptions: 23800, services: 9300, addons: 5100 },
];

const thousands = (value: number) => (value === 0 ? "0" : `${value / 1000}k`);
const dollars = (value: number) => `$${value.toLocaleString("en-US")}`;

/** Flat stacked bars with a gap, and a tooltip that details the total. */
export const TsBarFlat = () => (
	<TsBarChart
		data={data}
		index="month"
		series={["subscriptions", "services", "addons"]}
		config={{
			subscriptions: { label: "Subscriptions" },
			services: { label: "Services" },
			addons: { label: "Add-ons" },
		}}
		layout="stacked"
		flatBars
		barRadius={4}
		segmentGap={2}
		solidGrid
		axisFormat={thousands}
		tooltipFormat={dollars}
		tooltipTitle={(month) => `${month} 2026`}
		tooltipVariant="breakdown"
		title="Revenue by source"
		ariaLabel="Monthly revenue by source, stacked"
		height={240}
		className="w-full"
	/>
);
