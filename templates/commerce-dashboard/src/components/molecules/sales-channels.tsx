import type { TsChartConfig } from "#/components/jk/ts-chart";
import { TsPieChart } from "#/components/jk/ts-pie-chart";
import { channels } from "../data/dashboard-data";

const config = Object.fromEntries(
	channels.map((c, i) => [
		c.name,
		{ label: c.name, color: `var(--chart-${i + 1})` },
	]),
) satisfies TsChartConfig;

const money = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0,
});

/** Revenu par canal : donut et legende avec montant et part. */
export const SalesChannels = () => (
	<TsPieChart
		data={channels}
		name="name"
		value="revenue"
		config={config}
		ariaLabel="Revenue by acquisition channel"
		title="Acquisition"
		delta={{ value: 8.4, label: "vs last month" }}
		legend="bottom"
		centerLabel="Total GMV"
		valueFormat={(v) => money.format(v)}
		height={200}
		className="h-full"
	/>
);
