import { Card } from "#/components/jk/card";
import {
	byChannel,
	byRegion,
	closingDeals,
	closingSummary,
	funnel,
	hero,
	kpis,
	percent,
	quota,
	recentResults,
	shortMoney,
} from "#/data/sales";
import { cx } from "#/lib/utils";
import { BarList, Funnel, GoalMeter, SegmentedBar } from "./bars";
import { CumulativeRevenueChart, Sparkline } from "./charts";
import { Delta } from "./delta";
import { Panel, PanelAction } from "./panel";
import {
	Cell,
	Column,
	DealName,
	dealAmount,
	FollowUp,
	Head,
	Rep,
	Row,
	Rows,
	StageBadge,
	Table,
} from "./table";

// -------------------------------------------------------------------- hero

/** Le chiffre du trimestre, sa variation et l'atteinte de l'objectif. */
export function RevenueHero({ className }: { className?: string }) {
	return (
		<Card
			size="none"
			shadow={false}
			className={cx("flex flex-col px-6 py-5.5", className)}
		>
			<section aria-labelledby="hero-title" className="flex flex-1 flex-col">
				<h2
					id="hero-title"
					className="mb-2 text-sm font-medium text-muted-foreground"
				>
					{hero.label}
				</h2>
				<p className="mb-1.5 text-[2.75rem] leading-[3.25rem] font-medium tracking-[-0.035em] text-title-foreground tabular-nums sm:text-[3.25rem] sm:leading-14">
					{shortMoney(hero.value)}
				</p>
				<Delta delta={hero.delta} />
				<div className="mt-auto pt-6">
					<div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-[0.8125rem]">
						<span>
							<b className="text-sm font-semibold text-title-foreground tabular-nums">
								{hero.attainment}%
							</b>{" "}
							of the {shortMoney(hero.goal)} target
						</span>
						<span className="inline-flex items-center gap-1.25 font-medium text-success-text">
							<span
								aria-hidden="true"
								className="iconify tabler--trending-up size-3.5"
							/>
							Ahead of pace
						</span>
					</div>
					<GoalMeter
						value={hero.attainment}
						pace={hero.pace}
						label={`Target attainment ${hero.attainment}%`}
					/>
					<p className="mt-2.5 text-[0.8125rem] text-muted-foreground">
						{hero.foot}
					</p>
				</div>
			</section>
		</Card>
	);
}

// --------------------------------------------------------------------- kpis

/** Quatre indicateurs en 2 x 2 : valeur, variation, tendance hebdomadaire. */
export function KpiTiles({ className }: { className?: string }) {
	return (
		<div className={cx("grid gap-4 sm:grid-cols-2", className)}>
			{kpis.map((kpi) => (
				<Card
					key={kpi.label}
					size="none"
					shadow={false}
					className="grid grid-cols-[1fr_7rem] grid-rows-[auto_auto_1fr] gap-x-3 px-4.5 py-4"
				>
					<h3 className="col-span-full mb-1.5 text-[0.8125rem] font-medium text-muted-foreground">
						{kpi.label}
					</h3>
					<p className="text-[1.75rem] leading-[2.125rem] font-medium tracking-[-0.02em] text-title-foreground tabular-nums">
						{kpi.value}
					</p>
					<div className="col-start-1 mt-1.5 self-end">
						<Delta delta={kpi.delta} stacked />
					</div>
					<div className="col-start-2 row-span-2 row-start-2 self-end">
						<Sparkline data={kpi.spark} label={kpi.sparkLabel} />
					</div>
				</Card>
			))}
		</div>
	);
}

// ------------------------------------------------------------------- panels

export function CumulativePanel({ className }: { className?: string }) {
	return (
		<Panel
			id="cumulative-title"
			title="Cumulative revenue"
			description="Deals won, weekly running total, against the target and the comparison period"
			actions={<PanelAction icon="tabler--list">Table</PanelAction>}
			className={className}
		>
			<CumulativeRevenueChart />
		</Panel>
	);
}

export function FunnelPanel({ className }: { className?: string }) {
	return (
		<Panel
			id="funnel-title"
			title="Pipeline funnel"
			description="Deals created in the period, by stage reached"
			actions={<PanelAction icon="tabler--list">Table</PanelAction>}
			className={className}
		>
			<Funnel stages={funnel} format={shortMoney} label="Pipeline funnel" />
		</Panel>
	);
}

export function QuotaPanel({ className }: { className?: string }) {
	return (
		<Panel
			id="quota-title"
			title="Quota attainment by rep"
			description="Revenue signed against the period quota · marker at 100%"
			actions={
				<>
					<PanelAction iconEnd="tabler--arrow-right">Team</PanelAction>
					<PanelAction icon="tabler--list">Table</PanelAction>
				</>
			}
			className={className}
		>
			<BarList
				items={quota.map((rep) => ({
					name: rep.name,
					sub: rep.signed,
					value: rep.value,
				}))}
				max={130}
				marker={100}
				format={percent}
				label="Quota attainment"
			/>
		</Panel>
	);
}

export function MixPanel({ className }: { className?: string }) {
	return (
		<Panel
			id="mix-title"
			title="Where revenue comes from"
			description="Split of deals won in the period"
			actions={<PanelAction icon="tabler--list">Table</PanelAction>}
			className={className}
		>
			<div className="flex flex-col gap-6 pt-1">
				<div>
					<h4 className="mb-2.5 text-[0.8125rem] font-medium text-muted-foreground">
						By region
					</h4>
					<SegmentedBar
						parts={byRegion}
						format={shortMoney}
						label="Revenue by region"
					/>
				</div>
				<div>
					<h4 className="mb-2.5 text-[0.8125rem] font-medium text-muted-foreground">
						By channel
					</h4>
					<SegmentedBar
						parts={byChannel}
						format={shortMoney}
						label="Revenue by channel"
					/>
				</div>
			</div>
		</Panel>
	);
}

/** Les affaires a conclure ce mois-ci, dans la carte, sans en-tete gris. */
export function ClosingPanel({ className }: { className?: string }) {
	return (
		<Panel
			id="closing-title"
			title="Deals closing in November"
			description={closingSummary}
			actions={
				<PanelAction iconEnd="tabler--arrow-right">All deals</PanelAction>
			}
			className={className}
			bodyClassName="px-0 pt-2 pb-0"
		>
			<div data-compact="">
				<Table aria-labelledby="closing-title">
					<Head>
						<Column>Deal</Column>
						<Column>Rep</Column>
						<Column>Stage</Column>
						<Column align="right">Amount</Column>
						<Column align="right">Close</Column>
						<Column>Last contact</Column>
					</Head>
					<Rows>
						{closingDeals.map((deal) => (
							<Row key={deal.id}>
								<Cell className="ps-5">
									<DealName deal={deal} />
								</Cell>
								<Cell>
									<Rep name={deal.rep} />
								</Cell>
								<Cell>
									<StageBadge stage={deal.stage} />
								</Cell>
								<Cell align="right">{dealAmount(deal)}</Cell>
								<Cell align="right">{deal.close}</Cell>
								<Cell className="pe-5">
									<FollowUp deal={deal} />
								</Cell>
							</Row>
						))}
					</Rows>
				</Table>
			</div>
		</Panel>
	);
}

/** Fil des derniers resultats : pastille, phrase, date. */
export function ResultsPanel({ className }: { className?: string }) {
	return (
		<Panel
			id="results-title"
			title="Latest results"
			description="Deals won and lost, most recent first"
			className={className}
			bodyClassName="pt-3"
		>
			<ol className="flex flex-col gap-0.5 text-[0.8125rem]">
				{recentResults.map((result) => (
					<li
						key={result.id}
						className="flex min-h-7.5 items-center gap-2.5 text-muted-foreground"
					>
						<span
							aria-hidden="true"
							className="grid size-5.5 shrink-0 place-items-center rounded-full border border-border bg-background shadow-(--shadow-button)"
						>
							<span
								className={cx(
									"iconify size-3",
									result.outcome === "won"
										? "tabler--check text-success-text"
										: "tabler--x text-border-strong",
								)}
							/>
						</span>
						<span className="min-w-0 flex-1">
							<b className="font-medium text-title-foreground">{result.rep}</b>{" "}
							{result.outcome} {result.account} · {result.amount}
						</span>
						<time className="shrink-0 text-xs whitespace-nowrap">
							{result.date}
						</time>
					</li>
				))}
			</ol>
		</Panel>
	);
}
