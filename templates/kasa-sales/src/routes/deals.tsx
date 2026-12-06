import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "#/components/jk/button";
import { SearchField, SearchInput } from "#/components/jk/search-field";
import { Tab, TabList, Tabs } from "#/components/jk/tabs";
import { PageHeader } from "#/components/sales/page-header";
import {
	Cell,
	DealName,
	dealAmount,
	FollowUp,
	Head,
	Rep,
	Row,
	Rows,
	SortColumn,
	StageBadge,
	Table,
	TableCard,
	useSort,
} from "#/components/sales/table";
import { type Deal, dealsSummary, dealTabs, openDeals } from "#/data/sales";

export const Route = createFileRoute("/deals")({
	head: () => ({ meta: [{ title: "Deals — Kasa Sales" }] }),
	component: DealsPage,
});

type Key =
	| "account"
	| "rep"
	| "stage"
	| "amount"
	| "close"
	| "channel"
	| "lastContact";

const sortValue = (deal: Deal, key: Key): string | number =>
	key === "close" ? Date.parse(deal.close) : deal[key];

function DealsPage() {
	const [query, setQuery] = useState("");
	const filtered = openDeals.filter((deal) =>
		`${deal.account} ${deal.product} ${deal.id} ${deal.rep}`
			.toLowerCase()
			.includes(query.trim().toLowerCase()),
	);
	const { sorted, sort, onSort } = useSort<Deal, Key>(
		filtered,
		{ key: "close", direction: "ascending" },
		sortValue,
	);
	const col = (id: Key, label: string, align: "left" | "right" = "left") => (
		<SortColumn id={id} sort={sort} onSort={onSort} align={align}>
			{label}
		</SortColumn>
	);

	return (
		<>
			<PageHeader title="Deals" />
			<div className="flex flex-col gap-4">
				<div className="flex flex-wrap items-end justify-between gap-4">
					<Tabs defaultSelectedKey="open" aria-label="Deal status">
						<TabList
							withBorder={false}
							className="gap-1 rounded-full bg-muted p-1"
						>
							{dealTabs.map((tab) => (
								<Tab
									key={tab.id}
									id={tab.id}
									className="h-7 rounded-full px-3 py-0 text-[0.8125rem] font-normal text-muted-foreground selected:bg-card selected:text-title-foreground selected:shadow-(--shadow-button)"
								>
									{tab.label}
									{"count" in tab && (
										<span className="tabular-nums text-muted-foreground">
											{tab.count}
										</span>
									)}
								</Tab>
							))}
						</TabList>
					</Tabs>
					<SearchField
						aria-label="Search deals"
						value={query}
						onChange={setQuery}
						className="w-full sm:w-75"
					>
						<SearchInput
							size="sm"
							groupClass="h-8 bg-card"
							placeholder="Account, deal, rep…"
						/>
					</SearchField>
				</div>
				<p className="text-[0.8125rem] text-muted-foreground">{dealsSummary}</p>
				<TableCard>
					<Table aria-label="Open deals">
						<Head>
							{col("account", "Deal")}
							{col("rep", "Rep")}
							{col("stage", "Stage")}
							{col("amount", "Amount", "right")}
							{col("close", "Close", "right")}
							{col("channel", "Channel")}
							{col("lastContact", "Follow-up")}
						</Head>
						<Rows>
							{sorted.map((deal) => (
								<Row key={deal.id}>
									<Cell>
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
									<Cell>{deal.channel}</Cell>
									<Cell>
										<FollowUp deal={deal} verbose />
									</Cell>
								</Row>
							))}
						</Rows>
					</Table>
				</TableCard>
				<div className="flex items-center justify-between gap-4 py-1 text-[0.8125rem] text-muted-foreground">
					<span>
						Showing{" "}
						<b className="font-medium text-title-foreground tabular-nums">
							1–12
						</b>{" "}
						of 96
					</span>
					<nav aria-label="Pagination" className="flex items-center gap-2">
						<span className="tabular-nums">
							Page <b className="font-medium text-title-foreground">1</b> of 8
						</span>
						<Button
							variant="outline"
							size="icon-xs"
							isDisabled
							aria-label="Previous page"
							className="size-8"
						>
							<span
								aria-hidden="true"
								className="iconify tabler--chevron-left size-4"
							/>
						</Button>
						<Button
							variant="outline"
							size="icon-xs"
							aria-label="Next page"
							className="size-8"
						>
							<span
								aria-hidden="true"
								className="iconify tabler--chevron-right size-4"
							/>
						</Button>
					</nav>
				</div>
			</div>
		</>
	);
}
