import { createFileRoute } from "@tanstack/react-router";
import { SegmentedBar } from "#/components/sales/bars";
import { PageHeader } from "#/components/sales/page-header";
import { Panel } from "#/components/sales/panel";
import {
	Cell,
	Column,
	Head,
	Rep,
	Row,
	Rows,
	Table,
	TableCard,
} from "#/components/sales/table";
import {
	coverage,
	forecast,
	forecastNote,
	forecastNumbers,
	money,
	shortMoney,
} from "#/data/sales";
import { cx } from "#/lib/utils";

export const Route = createFileRoute("/forecast")({
	head: () => ({ meta: [{ title: "Forecast — Kasa Sales" }] }),
	component: ForecastPage,
});

const signedMoney = (value: number) =>
	`${value >= 0 ? "+" : "−"}${money(Math.abs(value))}`;

function ForecastPage() {
	return (
		<>
			<PageHeader
				title="Forecast"
				scope="Current quarter · Whole sales team"
				filterIds={["region", "team", "rep"]}
			/>
			<div className="flex flex-col gap-4">
				<p className="flex items-start gap-1.5 text-[0.8125rem] text-muted-foreground">
					<span
						aria-hidden="true"
						className="iconify tabler--info-circle mt-0.75 size-3.5 shrink-0"
					/>
					{forecastNote}
				</p>
				<Panel
					id="coverage-title"
					headingLevel={2}
					title="Q4 target coverage"
					description="Signed, then open deals closing before December 31. Commit: in negotiation with contact in the last 15 days. Best case: proposals and negotiations without recent contact."
				>
					<dl className="mb-5.5 grid grid-cols-2 gap-4 lg:grid-cols-4">
						{forecastNumbers.map((item) => (
							<div key={item.label}>
								<dt className="text-[0.8125rem] text-muted-foreground">
									{item.label}
								</dt>
								<dd className="mt-1 flex flex-col text-2xl leading-7.5 font-medium tracking-[-0.02em] text-title-foreground tabular-nums">
									{item.value}
									{item.note && (
										<span
											className={cx(
												"text-[0.8125rem] leading-5 font-medium tracking-normal",
												item.good
													? "text-success-text"
													: "text-muted-foreground",
											)}
										>
											{item.note}
										</span>
									)}
								</dd>
							</div>
						))}
					</dl>
					<SegmentedBar
						parts={coverage}
						format={shortMoney}
						label="Target coverage"
					/>
				</Panel>
				<TableCard>
					<Table aria-label="Forecast by rep">
						<Head>
							<Column>Rep</Column>
							<Column align="right">Signed</Column>
							<Column align="right">Commit</Column>
							<Column align="right">Best case</Column>
							<Column align="right">Quota</Column>
							<Column align="right">Projection</Column>
							<Column align="right">Gap to quota</Column>
						</Head>
						<Rows>
							{forecast.map((rep) => {
								const gap = rep.projection - rep.quota;
								return (
									<Row key={rep.name}>
										<Cell>
											<span className="font-medium text-title-foreground">
												<Rep name={rep.name} />
											</span>
										</Cell>
										<Cell align="right">{money(rep.signed)}</Cell>
										<Cell align="right">{money(rep.commit)}</Cell>
										<Cell align="right">{money(rep.best)}</Cell>
										<Cell align="right" className="text-muted-foreground">
											{money(rep.quota)}
										</Cell>
										<Cell
											align="right"
											className="font-medium text-title-foreground"
										>
											{money(rep.projection)}
										</Cell>
										<Cell
											align="right"
											className={
												gap >= 0 ? "text-success-text" : "text-destructive-text"
											}
										>
											{signedMoney(gap)}
										</Cell>
									</Row>
								);
							})}
						</Rows>
					</Table>
				</TableCard>
			</div>
		</>
	);
}
