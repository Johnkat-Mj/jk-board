import { Card } from "@/components/jk/card";
import { Icon } from "@/components/jk/icon";
import { Link } from "@/components/jk/link";
import { cx } from "@/lib/utils";

const transactions = [
	{
		icon: "ph--coffee",
		name: "Blue Bottle",
		category: "Food & drink",
		amount: "−€6.40",
	},
	{
		icon: "ph--receipt",
		name: "Northwind Traders",
		category: "Invoice LDG-0418",
		amount: "+€6,400",
	},
	{
		icon: "ph--cloud",
		name: "Hetzner",
		category: "Hosting",
		amount: "−€38.00",
	},
	{
		icon: "ph--airplane-tilt",
		name: "Air France",
		category: "Travel",
		amount: "−€212.00",
	},
];

export const Transactions01 = () => {
	return (
		<Card className="mx-auto flex w-full max-w-sm flex-col gap-4 [--ui-padding:--spacing(5)]">
			<div className="flex items-start justify-between gap-3">
				<span className="flex min-w-0 flex-col gap-1">
					<span className="text-[15px] font-semibold text-title-foreground">
						Recent transactions
					</span>
					<span className="text-sm text-muted-foreground">
						Your latest account activity.
					</span>
				</span>
				<Link href="/" className="text-xs font-medium">
					See all
				</Link>
			</div>
			<ul className="-mx-2 flex flex-col">
				{transactions.map((transaction) => (
					<li
						key={transaction.name}
						className="flex items-center gap-3 rounded-ui px-2 py-2 transition-colors hover:bg-muted/60"
					>
						<span className="flex size-9 shrink-0 items-center justify-center rounded-ui bg-muted text-title-foreground ring-1 ring-border">
							<Icon name={transaction.icon} />
						</span>
						<span className="flex min-w-0 flex-1 flex-col">
							<span className="truncate text-sm font-medium text-title-foreground">
								{transaction.name}
							</span>
							<span className="text-xs text-muted-foreground">
								{transaction.category}
							</span>
						</span>
						<span
							className={cx(
								"text-sm font-medium tabular-nums",
								transaction.amount.startsWith("+")
									? "text-success"
									: "text-title-foreground",
							)}
						>
							{transaction.amount}
						</span>
					</li>
				))}
			</ul>
		</Card>
	);
};
