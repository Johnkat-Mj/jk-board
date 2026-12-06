import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/jk/toggle-group";
import { cx } from "@/lib/utils";

const currency = "€";
const hint = "Globex usually pays in 41 days";
const buckets = ["Current", "1–30 days", "31–60 days", "60+ days"];
const bucketColor = [
	"bg-title-foreground",
	"bg-title-foreground/45",
	"bg-primary/55",
	"bg-primary",
];

const periods = {
	mtd: {
		label: "MTD",
		count: 12,
		overdue: 9840,
		clients: 3,
		aging: [24180, 14300, 6400, 3440],
	},
	qtd: {
		label: "QTD",
		count: 17,
		overdue: 12300,
		clients: 4,
		aging: [31200, 17900, 8300, 4500],
	},
	ytd: {
		label: "YTD",
		count: 17,
		overdue: 12300,
		clients: 4,
		aging: [33100, 16200, 8100, 4500],
	},
};
type Period = keyof typeof periods;

const money = (value: number) => currency + value.toLocaleString("en");

export const Outstanding01 = () => {
	const [period, setPeriod] = useState<Period>("mtd");
	const data = periods[period];
	const total = data.aging.reduce((sum, value) => sum + value, 0);

	return (
		<section className="flex flex-col gap-5 rounded-card bg-background p-5 ring-1 ring-border">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<span className="flex flex-col gap-2">
					<span className="font-mono text-[11px] font-medium tracking-[.08em] text-muted-foreground uppercase">
						Outstanding · {data.count} invoices
					</span>
					<span className="text-5xl leading-none font-light tracking-[-0.045em] text-title-foreground tabular-nums">
						{money(total)}
					</span>
				</span>
				<ToggleGroup
					aria-label="Period"
					appearance="segmented"
					selectedKeys={[period]}
					onSelectionChange={(keys) => {
						const next = [...keys][0];
						if (next) setPeriod(next as Period);
					}}
					disallowEmptySelection
					className="rounded-ui p-0.5"
				>
					{(Object.keys(periods) as Period[]).map((key) => (
						<ToggleGroupItem
							key={key}
							id={key}
							className="h-auto min-w-0 rounded-[calc(var(--radius-ui)-2px)] px-2.5 py-1 font-mono text-[11px] font-medium tracking-[.06em]"
						>
							{periods[key].label}
						</ToggleGroupItem>
					))}
				</ToggleGroup>
			</div>

			<p className="text-sm text-foreground">
				{money(data.overdue)} is overdue across{" "}
				<span className="font-medium text-title-foreground">
					{data.clients} clients
				</span>
				. {hint} —{" "}
				<a href="/" className="text-primary underline-offset-2 hover:underline">
					send a reminder today
				</a>
				.
			</p>

			<div className="flex flex-col gap-3">
				<span
					className="flex h-3.5 gap-0.5"
					role="img"
					aria-label="Outstanding by age"
				>
					{buckets.map((bucket, index) => (
						<span
							key={bucket}
							className={cx(
								"rounded-[2px] transition-[flex-grow] duration-500 ease-out",
								bucketColor[index],
							)}
							style={{ flexGrow: data.aging[index] }}
						/>
					))}
				</span>
				<dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
					{buckets.map((bucket, index) => (
						<div key={bucket} className="flex flex-col gap-0.5">
							<dt className="flex items-center gap-1.5">
								<span
									className={cx("size-2 rounded-[2px]", bucketColor[index])}
								/>
								<span className="font-mono text-[11px] font-medium tracking-[.08em] text-muted-foreground uppercase">
									{bucket}
								</span>
							</dt>
							<dd className="text-sm font-medium text-title-foreground tabular-nums">
								{money(data.aging[index] ?? 0)}
							</dd>
							<dd className="text-xs text-muted-foreground tabular-nums">
								{Math.round(((data.aging[index] ?? 0) / total) * 100)}%
							</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
};
