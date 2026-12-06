import { Button as RACButton } from "react-aria-components";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Container } from "#/components/atoms/container";
import { KpiCard } from "#/components/atoms/kpi-card";
import { kpis } from "#/components/data/dashboard-data";
import { Badge } from "#/components/jk/badge";
import { Button } from "#/components/jk/button";
import { Card } from "#/components/jk/card";
import { ToggleGroup, ToggleGroupItem } from "#/components/jk/toggle-group";
import { RecentOrders } from "#/components/molecules/recent-orders";
import { RevenueChart } from "#/components/molecules/revenue-chart";
import { SalesChannels } from "#/components/molecules/sales-channels";
import { TopProducts } from "#/components/molecules/top-products";

export const Route = createFileRoute("/")({ component: App });

/** Ce qui demande une action aujourd'hui. `tone` : pastille teintee par token. */
const pulse = [
	{
		label: "Awaiting fulfillment",
		value: "24",
		meta: "6 priority orders",
		icon: "solar--box-linear",
		tone: "bg-warning/12 text-warning-text",
	},
	{
		label: "Inventory alerts",
		value: "8",
		meta: "3 critical items",
		icon: "solar--danger-triangle-linear",
		tone: "bg-destructive/10 text-destructive-text",
	},
	{
		label: "Returns requested",
		value: "5",
		meta: "$428 pending",
		icon: "solar--undo-left-linear",
		tone: "bg-info/12 text-info-text",
	},
];

const periods = ["Today", "7 days", "30 days"];

function PeriodToggle() {
	const [period, setPeriod] = useState(new Set(["30 days"]));
	return (
		<ToggleGroup
			aria-label="Period"
			size="sm"
			selectionMode="single"
			disallowEmptySelection
			selectedKeys={period}
			onSelectionChange={(keys) => setPeriod(new Set([...keys].map(String)))}
			className="bg-card"
		>
			{periods.map((p) => (
				<ToggleGroupItem key={p} id={p} className="px-3 text-xs font-medium">
					{p}
				</ToggleGroupItem>
			))}
		</ToggleGroup>
	);
}

function DailyPulse() {
	return (
		<Card size="none" className="flex h-full flex-col rounded-card">
			<div className="flex items-center justify-between gap-3 px-4 pt-4 pb-2">
				<div>
					<h2 className="text-sm font-semibold text-title-foreground">
						Daily pulse
					</h2>
					<p className="mt-1 text-xs text-muted-foreground">
						Needs your attention
					</p>
				</div>
				<Badge
					variant="destructive"
					radius="full"
					className="bg-destructive/10 text-destructive-text"
				>
					37 open
				</Badge>
			</div>
			<ul className="flex flex-col px-2 pb-2">
				{pulse.map((item) => (
					<li key={item.label}>
						<RACButton className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2.5 text-left transition-[background-color,transform] duration-150 ease-(--ease-out) hover:bg-muted/60 active:scale-[0.98]">
							<span
								className={`grid size-8 shrink-0 place-items-center rounded-lg ${item.tone}`}
							>
								<span
									aria-hidden="true"
									className={`iconify ${item.icon} size-4`}
								/>
							</span>
							<span className="min-w-0 flex-1">
								<span className="block text-sm font-medium text-title-foreground">
									{item.label}
								</span>
								<span className="text-xs text-muted-foreground">
									{item.meta}
								</span>
							</span>
							<span className="text-lg font-medium text-title-foreground tabular-nums">
								{item.value}
							</span>
							<span
								aria-hidden="true"
								className="iconify solar--alt-arrow-right-linear size-4 text-muted-foreground"
							/>
						</RACButton>
					</li>
				))}
			</ul>
		</Card>
	);
}

function App() {
	return (
		<main className="min-h-[calc(100dvh-4rem)] pb-10">
			<Container className="max-w-360 pt-6">
				<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
					<div className="flex flex-col">
						<h1 className="text-base font-medium tracking-tight text-title-foreground">
							Commerce overview
						</h1>
						<p className="mt-1.5 text-sm text-muted-foreground">
							Updated just now · Jul 1 – Jul 29, 2025
						</p>
					</div>
					<div className="flex flex-wrap items-center gap-2">
						<PeriodToggle />
						<Button size="sm">
							<span
								aria-hidden="true"
								className="iconify solar--download-minimalistic-linear size-4"
							/>
							Export
						</Button>
					</div>
				</div>
			</Container>

			<Container className="max-w-360 pt-5">
				<section
					aria-label="Key metrics"
					className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
				>
					{kpis.map((metric) => (
						<KpiCard key={metric.label} {...metric} />
					))}
				</section>

				<section className="mt-3">
					<RevenueChart />
				</section>

				<section className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
					<DailyPulse />
					<SalesChannels />
					<TopProducts />
				</section>

				<section className="mt-3">
					<RecentOrders />
				</section>
			</Container>
		</main>
	);
}
