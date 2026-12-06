"use client";

import { BarChart } from "@/components/jk/bar-chart";
import {
	Card,
	CardBody,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/jk/card";

type EngagementPoint = {
	day: string;
	likes: number;
	comments: number;
	shares: number;
};

const engagementData: EngagementPoint[] = [
	{ day: "Mon", likes: 214, comments: 58, shares: 31 },
	{ day: "Tue", likes: 178, comments: 44, shares: 26 },
	{ day: "Wed", likes: 296, comments: 71, shares: 38 },
	{ day: "Thu", likes: 243, comments: 63, shares: 34 },
	{ day: "Fri", likes: 331, comments: 82, shares: 47 },
	{ day: "Sat", likes: 187, comments: 39, shares: 22 },
	{ day: "Sun", likes: 152, comments: 33, shares: 18 },
];

export const ChartBarDemo = () => {
	return (
		<Card className="w-full max-w-xl">
			<CardHeader className="border-b border-border">
				<CardTitle>Bar Chart</CardTitle>
				<CardDescription>
					A bar chart is a chart that uses bars to show comparisons between
					categories of data. The bars can be displayed horizontally or
					vertically.
				</CardDescription>
			</CardHeader>
			<CardBody className="pt-(--gutter)">
				<BarChart
					data={engagementData}
					dataKey="day"
					config={{
						likes: { label: "Likes" },
						comments: { label: "Comments" },
						shares: { label: "Shares" },
					}}
				/>
			</CardBody>
		</Card>
	);
};
