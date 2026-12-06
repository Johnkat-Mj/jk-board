import { TsPieChart } from "@/components/jk/ts-pie-chart";

const data = [
	{ plan: "Free", users: 640 },
	{ plan: "Pro", users: 280 },
	{ plan: "Team", users: 120 },
];

export const TsPieSolid = () => {
	return (
		<TsPieChart
			data={data}
			name="plan"
			value="users"
			hole={0}
			title="Users by plan"
			description="Active accounts"
			ariaLabel="Users by plan"
			className="w-full"
		/>
	);
};
