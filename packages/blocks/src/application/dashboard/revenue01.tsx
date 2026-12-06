import { useState } from "react";
import { Badge } from "@/components/jk/badge";
import { Card } from "@/components/jk/card";
import { cx } from "@/lib/utils";

const collected: [string, number][] = [
	["May", 42.8],
	["Jun", 58.1],
	["Jul", 51.4],
	["Aug", 66.2],
	["Sep", 49.7],
	["Oct", 74.3],
];
const last = collected.length - 1;

export const Revenue01 = () => {
	const [active, setActive] = useState(last);
	const [month, value] = collected[active] ?? collected[last] ?? ["", 0];

	return (
		<Card className="mx-auto flex w-full max-w-sm flex-col gap-4 [--ui-padding:--spacing(5)]">
			<div className="flex items-start justify-between gap-3">
				<span className="flex min-w-0 flex-col gap-1">
					<span className="text-[15px] font-semibold text-title-foreground">
						Collected
					</span>
					<span className="text-sm text-muted-foreground">
						Payments received, last six months.
					</span>
				</span>
				<Badge variant="success" className="shrink-0 whitespace-nowrap">
					+18%
				</Badge>
			</div>
			{/* biome-ignore lint/a11y/noStaticElementInteractions: survol purement visuel, les valeurs sont aussi lisibles dans l'aria-label */}
			<div onMouseLeave={() => setActive(last)} className="flex flex-col gap-4">
				<span className="flex items-baseline gap-2">
					<span className="text-3xl font-semibold tracking-tight text-title-foreground tabular-nums">
						€{value.toFixed(1)}k
					</span>
					<span className="text-sm text-muted-foreground">in {month}</span>
				</span>
				<div
					className="relative flex h-36 items-end gap-2"
					role="img"
					aria-label="Collected per month"
				>
					<span
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between"
					>
						{[1, 2, 3, 4].map((grid) => (
							<span
								key={grid}
								className="border-t border-dashed border-border"
							/>
						))}
					</span>
					{collected.map(([name, amount], index) => (
						// biome-ignore lint/a11y/noStaticElementInteractions: survol purement visuel
						<span
							key={name}
							onMouseEnter={() => setActive(index)}
							className="relative flex h-full flex-1 cursor-default flex-col items-center justify-end gap-1.5"
						>
							<span
								className={cx(
									"w-full rounded-t-[calc(var(--radius-ui)*.6)] rounded-b-[2px] transition-colors duration-200",
									active === index ? "bg-primary" : "bg-primary/25",
								)}
								style={{
									height: `calc(${Math.round((amount / 74.3) * 100)}% - 1.5rem)`,
								}}
							/>
							<span
								className={cx(
									"text-[11px] transition-colors",
									active === index
										? "text-title-foreground font-medium"
										: "text-muted-foreground",
								)}
							>
								{name}
							</span>
						</span>
					))}
				</div>
			</div>
			<div className="grid grid-cols-2 gap-2">
				<span className="flex flex-col gap-0.5 rounded-ui bg-muted/60 p-3">
					<span className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
						Avg. per month
					</span>
					<span className="text-base font-semibold text-title-foreground tabular-nums">
						€57,080
					</span>
				</span>
				<span className="flex flex-col gap-0.5 rounded-ui bg-muted/60 p-3">
					<span className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
						Next payout
					</span>
					<span className="text-base font-semibold text-title-foreground">
						Oct 21
					</span>
				</span>
			</div>
		</Card>
	);
};
