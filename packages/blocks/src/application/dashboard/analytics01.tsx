import { AreaChart } from "@/components/jk/area-chart";
import { Badge } from "@/components/jk/badge";
import { Button } from "@/components/jk/button";
import {
	Card,
	CardBody,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/jk/card";
import { Icon } from "@/components/jk/icon";
import {
	NativeTable,
	NativeTableCell,
	NativeTableColumn,
	NativeTableColumns,
	NativeTableRow,
	NativeTableRows,
} from "@/components/jk/native-table";

type TrafficPoint = {
	day: string;
	sessions: number;
	signups: number;
};

const traffic: TrafficPoint[] = [
	{ day: "Mon", sessions: 4210, signups: 128 },
	{ day: "Tue", sessions: 3980, signups: 116 },
	{ day: "Wed", sessions: 5240, signups: 174 },
	{ day: "Thu", sessions: 4870, signups: 151 },
	{ day: "Fri", sessions: 6120, signups: 208 },
	{ day: "Sat", sessions: 3410, signups: 87 },
	{ day: "Sun", sessions: 2980, signups: 74 },
];

const metrics = [
	{
		label: "Sessions",
		value: "30 810",
		delta: "+12,4 %",
		up: true,
		icon: "ph--pulse",
	},
	{
		label: "Inscriptions",
		value: "938",
		delta: "+8,1 %",
		up: true,
		icon: "ph--user-plus",
	},
	{
		label: "Conversion",
		value: "3,04 %",
		delta: "-0,3 pt",
		up: false,
		icon: "ph--target",
	},
	{
		label: "Revenu",
		value: "18 420 €",
		delta: "+21,7 %",
		up: true,
		icon: "ph--currency-eur",
	},
];

const sources = [
	{
		source: "Recherche organique",
		sessions: "12 480",
		share: "40,5 %",
		trend: "up",
	},
	{ source: "Direct", sessions: "7 210", share: "23,4 %", trend: "up" },
	{ source: "Referral", sessions: "5 630", share: "18,3 %", trend: "down" },
	{ source: "Social", sessions: "3 290", share: "10,7 %", trend: "up" },
	{ source: "Email", sessions: "2 200", share: "7,1 %", trend: "down" },
];

export const Analytics01 = () => {
	return (
		<section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
			<header className="flex flex-wrap items-end justify-between gap-4">
				<div>
					<h1 className="text-title-foreground text-2xl font-semibold">
						Vue d'ensemble
					</h1>
					<p className="text-muted-foreground mt-1 text-sm">
						Sept derniers jours, compares a la periode precedente.
					</p>
				</div>
				<div className="flex items-center gap-2">
					<Button variant="outline" size="sm">
						<Icon name="ph--calendar-blank" />7 jours
					</Button>
					<Button size="sm">
						<Icon name="ph--download-simple" />
						Exporter
					</Button>
				</div>
			</header>

			<div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{metrics.map((metric) => (
					<Card key={metric.label}>
						<div className="flex items-start justify-between">
							<div className="text-muted-foreground flex items-center gap-2 text-sm">
								<Icon name={metric.icon} />
								{metric.label}
							</div>
							<Badge variant={metric.up ? "success" : "destructive"}>
								{metric.delta}
							</Badge>
						</div>
						<p className="text-title-foreground mt-3 text-3xl font-semibold tabular-nums">
							{metric.value}
						</p>
					</Card>
				))}
			</div>

			<div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
				<Card className="min-w-0">
					<CardHeader>
						<CardTitle>Sessions et inscriptions</CardTitle>
						<CardDescription>
							Volume quotidien sur la periode selectionnee.
						</CardDescription>
					</CardHeader>
					<CardBody>
						<AreaChart
							data={traffic}
							dataKey="day"
							config={{
								sessions: { label: "Sessions" },
								signups: { label: "Inscriptions" },
							}}
						/>
					</CardBody>
				</Card>

				<Card className="min-w-0">
					<CardHeader>
						<CardTitle>Sources de trafic</CardTitle>
						<CardDescription>Reparties sur la periode.</CardDescription>
					</CardHeader>
					<CardBody>
						<NativeTable hoverable>
							<NativeTableColumns>
								<NativeTableColumn>Source</NativeTableColumn>
								<NativeTableColumn>Sessions</NativeTableColumn>
								<NativeTableColumn>Part</NativeTableColumn>
							</NativeTableColumns>
							<NativeTableRows>
								{sources.map((entry) => (
									<NativeTableRow key={entry.source}>
										<NativeTableCell>
											<span className="flex items-center gap-2">
												<Icon
													name={
														entry.trend === "up"
															? "ph--trend-up"
															: "ph--trend-down"
													}
													className={
														entry.trend === "up"
															? "text-success"
															: "text-destructive"
													}
												/>
												{entry.source}
											</span>
										</NativeTableCell>
										<NativeTableCell className="tabular-nums">
											{entry.sessions}
										</NativeTableCell>
										<NativeTableCell className="tabular-nums">
											{entry.share}
										</NativeTableCell>
									</NativeTableRow>
								))}
							</NativeTableRows>
						</NativeTable>
					</CardBody>
				</Card>
			</div>
		</section>
	);
};
