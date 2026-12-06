import { TsLineChart } from "@/components/jk/ts-line-chart";

const data = [
	{ week: "Sep 1", signups: 412 },
	{ week: "Sep 8", signups: 438 },
	{ week: "Sep 15", signups: 425 },
	{ week: "Sep 22", signups: 461 },
	{ week: "Sep 29", signups: 1_476 },
	{ week: "Oct 6", signups: 982 },
	{ week: "Oct 13", signups: 864 },
	{ week: "Oct 20", signups: 811 },
	{ week: "Oct 27", signups: 846 },
];

/** A marker explains the jump in the curve right where it happens. */
export const TsLineAnnotation = () => (
	<TsLineChart
		data={data}
		index="week"
		series={["signups"]}
		config={{ signups: { label: "Sign-ups" } }}
		annotations={[{ x: "Sep 29", label: "Launch week" }]}
		title="Weekly sign-ups"
		description="The launch more than tripled sign-ups for a week"
		ariaLabel="Weekly sign-ups in September and October, with the launch week marked"
		height={240}
		className="w-full"
	/>
);
