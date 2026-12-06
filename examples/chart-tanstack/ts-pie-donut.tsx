import { TsPieChart } from "@/components/jk/ts-pie-chart";

const data = [
	{ plan: "Team", accounts: 1_284 },
	{ plan: "Pro", accounts: 842 },
	{ plan: "Starter", accounts: 516 },
	{ plan: "Enterprise", accounts: 138 },
];

/** The total in the hole, every slice listed with its value and share. */
export const TsPieDonut = () => (
	<TsPieChart
		data={data}
		name="plan"
		value="accounts"
		centerLabel="Accounts"
		title="Accounts by plan"
		description="Paying accounts on November 30"
		ariaLabel="Paying accounts by plan"
		valueFormat={(value) => value.toLocaleString("en-US")}
		className="w-full"
	/>
);
