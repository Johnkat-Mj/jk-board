import { useState } from "react";
import { Button } from "@/components/jk/button";
import { cx } from "@/lib/utils";

const currency = "€";
const urgentWithin = 3;
const items = [
	{ in: 2, client: "Umbrella Group", number: "LDG-0423", amount: 4800 },
	{ in: 5, client: "Hooli", number: "LDG-0424", amount: 3150 },
	{ in: 9, client: "Initech", number: "LDG-0425", amount: 2800 },
	{ in: 18, client: "Acme Corporation", number: "LDG-0426", amount: 1800 },
];

const total = items.reduce((sum, item) => sum + item.amount, 0);
const horizon = Math.max(...items.map((item) => item.in), 0);

export const Due01 = () => {
	const [sent, setSent] = useState<string[]>([]);

	return (
		<section className="flex flex-col gap-3 rounded-card bg-background p-5 ring-1 ring-border">
			<div className="flex items-baseline gap-3">
				<h2 className="text-sm font-medium text-title-foreground">
					Coming due
				</h2>
				<span className="text-xs text-muted-foreground tabular-nums">
					{currency}
					{(total / 1000).toFixed(1)}k in {horizon} days
				</span>
			</div>
			<ul>
				{items.map((item) => {
					const isSent = sent.includes(item.number);
					return (
						<li
							key={item.number}
							className="flex items-center gap-3 border-t border-border py-2.5 first:border-t-0"
						>
							<span
								className={cx(
									"flex h-5 w-8 shrink-0 items-center justify-center rounded-[5px] font-mono text-[11px]",
									item.in <= urgentWithin
										? "bg-primary/12 text-primary"
										: "text-foreground ring-1 ring-border-strong ring-inset",
								)}
							>
								{item.in}d
							</span>
							<span className="flex min-w-0 flex-1 flex-col">
								<span className="truncate text-xs font-medium text-title-foreground">
									{item.client}
								</span>
								<span className="font-mono text-[11px] text-muted-foreground">
									{item.number}
								</span>
							</span>
							<span className="text-xs font-medium text-title-foreground tabular-nums">
								{currency}
								{item.amount.toLocaleString("en-US")}
							</span>
							<Button
								size="xs"
								variant="outline"
								className="w-16 justify-center"
								isDisabled={isSent}
								onPress={() => setSent([...sent, item.number])}
							>
								{isSent ? "Sent" : "Remind"}
							</Button>
						</li>
					);
				})}
			</ul>
		</section>
	);
};
