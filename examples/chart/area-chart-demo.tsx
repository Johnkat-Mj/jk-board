"use client";

import { AreaChart } from "@/components/jk/area-chart";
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

export const AreaChartDemo = () => {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Engagement last 7d</CardTitle>
				<CardDescription>
					Tracks likes, comments, and shares during the most recent 7-day
					period.
				</CardDescription>
			</CardHeader>
			<CardBody>
				<AreaChart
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
