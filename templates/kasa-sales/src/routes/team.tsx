import { createFileRoute } from "@tanstack/react-router";
import { Meter } from "react-aria-components";
import { Button } from "#/components/jk/button";
import { PageHeader } from "#/components/sales/page-header";
import {
	Cell,
	Column,
	Head,
	Rep,
	Row,
	Rows,
	SortColumn,
	Table,
	TableCard,
	useSort,
} from "#/components/sales/table";
import { money, team, teamSummary } from "#/data/sales";
import { cx } from "#/lib/utils";

export const Route = createFileRoute("/team")({
	head: () => ({ meta: [{ title: "Team — Kasa Sales" }] }),
	component: TeamPage,
});

type Member = (typeof team)[number];
type Key =
	| "name"
	| "region"
	| "signed"
	| "quota"
	| "attainment"
	| "won"
	| "avgDeal"
	| "winRate"
	| "cycle"
	| "pipeline";

/** Les colonnes en texte (« $25k », « 53% ») se trient sur leur nombre. */
const sortValue = (row: Member, key: Key): string | number => {
	const value = row[key];
	if (typeof value === "number") return value;
	if (key === "name" || key === "region") return value;
	const n = Number.parseFloat(value.replace(/[^0-9.]/g, ""));
	return value.includes("M") ? n * 1000 : n;
};

/** Bande de chiffres de l'equipe, separes par des filets verticaux. */
function TeamSummary() {
	return (
		<dl className="grid grid-cols-2 overflow-hidden rounded-card bg-card ring-1 ring-border-card md:grid-cols-3 xl:grid-cols-5">
			{teamSummary.map((item) => (
				<div
					key={item.label}
					className="flex flex-col gap-1 border-border px-4.5 py-4 not-first:border-l max-md:nth-[odd]:border-l-0 max-md:nth-[n+3]:border-t md:max-xl:nth-[4]:border-l-0 md:max-xl:nth-[n+4]:border-t"
				>
					<dt className="text-[0.8125rem] text-muted-foreground">
						{item.label}
					</dt>
					<dd className="text-[1.375rem] leading-7 font-medium tracking-[-0.01em] text-title-foreground tabular-nums">
						{item.value}
					</dd>
				</div>
			))}
		</dl>
	);
}

function Attainment({ member }: { member: Member }) {
	return (
		<span className="inline-flex items-center gap-2.5">
			<Meter
				value={Math.min(member.attainment, 100)}
				aria-label={`Attainment ${member.name}`}
				className="relative h-1.5 w-22 overflow-hidden rounded-full bg-muted ring-1 ring-border ring-inset"
			>
				<span
					className="absolute inset-y-0 left-0 rounded-full bg-chart-1"
					style={{ width: `${Math.min(member.attainment, 100)}%` }}
				/>
			</Meter>
			<span
				className={cx(
					"tabular-nums",
					member.attainment >= 100 && "font-medium text-success-text",
				)}
			>
				{Math.round(member.attainment)}%
			</span>
		</span>
	);
}

function TeamPage() {
	const { sorted, sort, onSort } = useSort<Member, Key>(
		team,
		{ key: "attainment", direction: "descending" },
		sortValue,
	);
	const col = (id: Key, label: string, align: "left" | "right" = "right") => (
		<SortColumn id={id} sort={sort} onSort={onSort} align={align}>
			{label}
		</SortColumn>
	);
	return (
		<>
			<PageHeader title="Team" />
			<div className="flex flex-col gap-4">
				<TeamSummary />
				<TableCard>
					<Table aria-label="Performance by rep, this quarter">
						<Head>
							{col("name", "Rep", "left")}
							{col("region", "Region", "left")}
							{col("signed", "Signed")}
							{col("quota", "Quota")}
							{col("attainment", "Attainment", "left")}
							{col("won", "Won")}
							{col("avgDeal", "Avg. deal")}
							{col("winRate", "Win rate")}
							{col("cycle", "Median cycle")}
							{col("pipeline", "Open pipeline")}
							<Column sr>Actions</Column>
						</Head>
						<Rows>
							{sorted.map((member) => (
								<Row key={member.name}>
									<Cell>
										<Rep name={member.name} sub={member.segment} />
									</Cell>
									<Cell>{member.region}</Cell>
									<Cell align="right">{money(member.signed)}</Cell>
									<Cell align="right" className="text-muted-foreground">
										{money(member.quota)}
									</Cell>
									<Cell>
										<Attainment member={member} />
									</Cell>
									<Cell align="right">{member.won}</Cell>
									<Cell align="right">{member.avgDeal}</Cell>
									<Cell align="right">{member.winRate}</Cell>
									<Cell align="right">{member.cycle}</Cell>
									<Cell align="right">{member.pipeline}</Cell>
									<Cell align="right">
										<Button
											variant="ghost"
											size="xs"
											className="h-7 px-2 text-[0.8125rem] font-normal text-muted-foreground"
										>
											View details
										</Button>
									</Cell>
								</Row>
							))}
						</Rows>
					</Table>
				</TableCard>
			</div>
		</>
	);
}
