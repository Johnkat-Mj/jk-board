import type { ReactNode } from "react";
import { Avatar } from "#/components/jk/avatar";
import { Button } from "#/components/jk/button";
import { Card } from "#/components/jk/card";
import { Tracker } from "#/components/jk/tracker";
import { TsBarChart } from "#/components/jk/ts-bar-chart";
import type { TsChartConfig } from "#/components/jk/ts-chart";
import {
	avgDailyRevenue,
	type CourseState,
	cents,
	courseHealth,
	dailyRevenue,
	type EnrollmentStatus,
	enrollments,
	initials,
	issues,
	type Kpi,
	kpis,
	money,
	payout,
} from "#/data/lms";
import { cx } from "#/lib/utils";

// --------------------------------------------------------------------- shared

/** Carte de section : blanche, coins 2xl, ombre a peine posee. */
function Surface({
	className,
	children,
}: {
	className?: string;
	children: ReactNode;
}) {
	return (
		<Card
			size="none"
			shadow={false}
			className={cx("flex min-w-0 flex-col rounded-2xl shadow-xs", className)}
		>
			{children}
		</Card>
	);
}

/** Pastille d'etat : point colore et libelle sur fond teinte. */
function Pill({
	tone,
	dot = true,
	children,
}: {
	tone: "success" | "warning" | "info" | "neutral";
	dot?: boolean;
	children: ReactNode;
}) {
	const tones = {
		success: "bg-success/12 text-success-text",
		warning: "bg-warning/14 text-warning-text",
		info: "bg-info/12 text-info-text",
		neutral: "bg-muted text-muted-foreground",
	};
	return (
		<span
			className={cx(
				"inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
				tones[tone],
			)}
		>
			{dot && (
				<span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
			)}
			{children}
		</span>
	);
}

function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
	return (
		<a
			href={href}
			className="inline-flex items-center gap-1 text-sm text-subtitle-foreground transition-colors duration-150 hover:text-title-foreground"
		>
			{children}
			<span
				aria-hidden="true"
				className="iconify hugeicons--arrow-right-01 size-4"
			/>
		</a>
	);
}

// ------------------------------------------------------------------------ KPI

/** Mini-tendance : barres fines, la derniere (periode en cours) en accent. */
function TrendBars({ trend, good }: { trend: number[]; good: boolean }) {
	return (
		<span aria-hidden="true" className="flex h-9 items-end gap-0.75">
			{trend.map((h, i) => (
				<span
					// biome-ignore lint/suspicious/noArrayIndexKey: barres de position fixe
					key={i}
					className={cx(
						"w-1.5 rounded-full",
						i === trend.length - 1
							? good
								? "bg-primary"
								: "bg-muted-foreground"
							: "bg-border-strong/70",
					)}
					style={{ height: `${Math.round(h * 100)}%` }}
				/>
			))}
		</span>
	);
}

function KpiCell({ kpi }: { kpi: Kpi }) {
	const good = kpi.invert ? kpi.change < 0 : kpi.change >= 0;
	const up = kpi.change >= 0;
	return (
		<div className="flex flex-col gap-4 bg-card p-5">
			<div className="flex items-center gap-2.5">
				<span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/8 text-primary">
					<span
						aria-hidden="true"
						className={cx("iconify size-4.5", kpi.icon)}
					/>
				</span>
				<dt className="flex-1 truncate text-sm text-subtitle-foreground">
					{kpi.label}
				</dt>
				<span
					className={cx(
						"inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
						good
							? "bg-success/12 text-success-text"
							: "bg-destructive/10 text-destructive-text",
					)}
				>
					<span
						aria-hidden="true"
						className={cx(
							"iconify size-3",
							up ? "hugeicons--arrow-up-01" : "hugeicons--arrow-down-01",
						)}
					/>
					{Math.abs(kpi.change).toFixed(1)}%
				</span>
			</div>
			<dd className="flex items-end justify-between gap-3">
				<span className="min-w-0">
					<span className="block text-3xl font-semibold tracking-tight text-title-foreground tabular-nums">
						{kpi.value}
					</span>
					<span className="mt-1 block truncate text-xs text-muted-foreground tabular-nums">
						{kpi.previous}
					</span>
				</span>
				<TrendBars trend={kpi.trend} good={good} />
			</dd>
		</div>
	);
}

/** Les quatre indicateurs dans une seule carte, separes par des filets de 1px. */
export function KpiStrip() {
	return (
		<Surface className="overflow-hidden">
			<dl className="grid gap-px bg-border sm:grid-cols-2 xl:grid-cols-4">
				{kpis.map((kpi) => (
					<KpiCell key={kpi.label} kpi={kpi} />
				))}
			</dl>
		</Surface>
	);
}

// -------------------------------------------------------------------- revenue

const revenueSeries = ["revenue"] as const;
const revenueConfig = {
	revenue: { label: "Payments received", color: "var(--chart-1)" },
} satisfies TsChartConfig;

export function RevenueCard() {
	return (
		<Surface>
			<div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5">
				<h2 className="flex items-baseline gap-2">
					<span className="text-base font-medium text-title-foreground">
						Revenue
					</span>
					<span className="text-sm text-muted-foreground tabular-nums">
						<span className="text-subtitle-foreground">
							{money.format(avgDailyRevenue)}
						</span>{" "}
						avg / day
					</span>
				</h2>
				<span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-subtitle-foreground ring-1 ring-border">
					<span
						aria-hidden="true"
						className="size-2 rounded-[3px] bg-chart-1"
					/>
					Payments received
				</span>
			</div>
			<div className="flex-1 p-5 pt-6">
				<TsBarChart
					data={dailyRevenue}
					index="day"
					series={revenueSeries}
					config={revenueConfig}
					ariaLabel="Payments received per day this period"
					highlight={dailyRevenue.at(-1)?.day}
					legend={false}
					height={260}
					yFormat={(v) => (v === 0 ? "$0" : `$${(v / 1000).toFixed(1)}k`)}
				/>
			</div>
		</Surface>
	);
}

// ------------------------------------------------------------- course health

const stateStyle: Record<
	CourseState,
	{ pill: "success" | "warning" | "info" | "neutral"; tile: string }
> = {
	live: { pill: "success", tile: "bg-primary/8 text-primary" },
	review: { pill: "info", tile: "bg-info/10 text-info-text" },
	draft: { pill: "neutral", tile: "bg-muted text-muted-foreground" },
	attention: { pill: "warning", tile: "bg-warning/14 text-warning-text" },
};

export function CourseHealth() {
	return (
		<Surface>
			<div className="flex items-center justify-between gap-3 px-5 pt-5 pb-3">
				<h2 className="text-base font-medium text-title-foreground">
					Course health
				</h2>
				{issues > 0 && <Pill tone="warning">{issues} needs attention</Pill>}
			</div>
			<ul className="flex-1 divide-y divide-border px-5">
				{courseHealth.map((course) => (
					<li key={course.name} className="flex items-center gap-3 py-3.5">
						<span
							className={cx(
								"grid size-9 shrink-0 place-items-center rounded-xl",
								stateStyle[course.state].tile,
							)}
						>
							<span
								aria-hidden="true"
								className={cx("iconify size-4.5", course.icon)}
							/>
						</span>
						<div className="min-w-0 flex-1">
							<p className="truncate text-sm font-medium text-title-foreground">
								{course.name}
							</p>
							<p className="truncate text-xs text-muted-foreground">
								{course.meta}
							</p>
						</div>
						<Pill tone={stateStyle[course.state].pill}>{course.label}</Pill>
					</li>
				))}
			</ul>
			<div className="border-t border-border px-5 py-4">
				<ArrowLink href="#courses">View all courses</ArrowLink>
			</div>
		</Surface>
	);
}

// --------------------------------------------------------------- enrollments

const statusTone: Record<EnrollmentStatus, "success" | "neutral" | "warning"> =
	{
		Paid: "success",
		Refunded: "neutral",
		Pending: "warning",
	};

export function RecentEnrollments() {
	return (
		<Surface>
			<div className="flex items-center justify-between gap-3 px-5 pt-5 pb-2">
				<h2 className="flex items-baseline gap-2">
					<span className="text-base font-medium text-title-foreground">
						Enrollments
					</span>
					<span className="text-sm text-muted-foreground">Latest</span>
				</h2>
				<ArrowLink href="#students">View all</ArrowLink>
			</div>
			<div className="overflow-x-auto px-5 pb-2">
				<table className="w-full min-w-lg text-sm">
					<caption className="sr-only">Latest enrollments</caption>
					<thead className="sr-only">
						<tr>
							<th>Student</th>
							<th>Course</th>
							<th>Plan</th>
							<th>Amount</th>
							<th>Status</th>
							<th>Time</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-border">
						{enrollments.map((row) => (
							<tr key={`${row.student}-${row.time}`}>
								<td className="py-3 pe-3">
									<span className="flex items-center gap-3">
										<Avatar
											size="sm"
											text={initials(row.student)}
											className="shrink-0 text-xs"
										/>
										<span className="truncate font-medium text-title-foreground">
											{row.student}
										</span>
									</span>
								</td>
								<td className="hidden max-w-48 truncate px-3 py-3 text-muted-foreground 2xl:table-cell">
									{row.course}
								</td>
								<td className="px-3 py-3 text-subtitle-foreground">
									{row.plan}
								</td>
								<td
									className={cx(
										"px-3 py-3 text-right font-medium whitespace-nowrap tabular-nums",
										row.amount < 0
											? "text-destructive-text"
											: "text-title-foreground",
									)}
								>
									{row.amount < 0 ? "−" : ""}
									{cents.format(Math.abs(row.amount))}
								</td>
								<td className="px-3 py-3">
									<Pill tone={statusTone[row.status]}>{row.status}</Pill>
								</td>
								<td className="py-3 ps-3 text-right text-xs whitespace-nowrap text-muted-foreground">
									{row.time}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</Surface>
	);
}

// -------------------------------------------------------------------- payout

const SEGMENTS = 44;
const availableShare = payout.available / (payout.available + payout.settling);

export function PayoutCard() {
	const filled = Math.round(availableShare * SEGMENTS);
	const segments = Array.from({ length: SEGMENTS }, (_, i) => ({
		color: i < filled ? "bg-primary" : "bg-border-strong/60",
	}));
	return (
		<Surface>
			<div className="flex items-center justify-between gap-3 px-5 pt-5">
				<h2 className="text-base font-medium text-title-foreground">Payout</h2>
				<Pill tone="neutral" dot={false}>
					Automatic · monthly
				</Pill>
			</div>
			<div className="flex flex-1 flex-col px-5 pt-5">
				<p className="text-sm text-muted-foreground">Next payout</p>
				<p className="mt-1 text-4xl font-semibold tracking-tight text-title-foreground tabular-nums">
					{cents.format(payout.next)}
				</p>
				<p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
					<span aria-hidden="true" className="iconify hugeicons--bank size-4" />
					{payout.date} · Bank account{" "}
					<span className="text-subtitle-foreground tabular-nums">
						····{payout.account}
					</span>
				</p>

				<Tracker
					data={segments}
					disabledTooltip
					aria-hidden="true"
					className="mt-6 h-2.5"
				/>

				<dl className="mt-4 divide-y divide-border text-sm">
					<div className="flex items-center justify-between py-2.5">
						<dt className="flex items-center gap-2 text-subtitle-foreground">
							<span
								aria-hidden="true"
								className="size-2 rounded-[3px] bg-primary"
							/>
							Available now
						</dt>
						<dd className="font-medium text-title-foreground tabular-nums">
							{cents.format(payout.available)}
						</dd>
					</div>
					<div className="flex items-center justify-between py-2.5">
						<dt className="flex items-center gap-2 text-subtitle-foreground">
							<span
								aria-hidden="true"
								className="size-2 rounded-[3px] bg-border-strong"
							/>
							Settling by {payout.settlingBy}
						</dt>
						<dd className="font-medium text-title-foreground tabular-nums">
							{cents.format(payout.settling)}
						</dd>
					</div>
				</dl>
			</div>
			<div className="flex items-center gap-2 p-5">
				<Button variant="outline" className="flex-1">
					Pay out available now
				</Button>
				<Button variant="ghost">Settings</Button>
			</div>
		</Surface>
	);
}
