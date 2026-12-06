const currency = "€";
const period = "this week";
const payments = [
	{
		client: "Soylent Co.",
		detail: "LDG-0427 · card",
		amount: 7200,
		when: "Today",
	},
	{
		client: "Initech",
		detail: "LDG-0425 · bank transfer, part",
		amount: 2800,
		when: "Yesterday",
	},
	{
		client: "Acme Corporation",
		detail: "LDG-0419 · SEPA",
		amount: 1800,
		when: "Oct 9",
	},
	{ client: "Hooli", detail: "LDG-0416 · card", amount: 4300, when: "Oct 7" },
];

const total = payments.reduce((sum, payment) => sum + payment.amount, 0);

export const Payments01 = () => {
	return (
		<section className="flex flex-col gap-3 rounded-card bg-background p-5 ring-1 ring-border">
			<div className="flex items-baseline gap-3">
				<h2 className="text-sm font-medium text-title-foreground">
					Payments received
				</h2>
				<span className="text-xs text-muted-foreground tabular-nums">
					{currency}
					{(total / 1000).toFixed(1)}k {period}
				</span>
			</div>
			<ol>
				{payments.map((payment) => (
					<li
						key={payment.client}
						className="grid grid-cols-[0.875rem_minmax(0,1fr)_auto] items-start gap-2.5 border-t border-border py-2.5 first:border-t-0"
					>
						<span
							className="font-mono text-xs font-medium text-primary"
							aria-hidden="true"
						>
							+
						</span>
						<span className="flex min-w-0 flex-col">
							<span className="truncate text-xs font-medium text-title-foreground">
								{payment.client}
							</span>
							<span className="truncate text-xs text-muted-foreground">
								{payment.detail}
							</span>
						</span>
						<span className="flex flex-col items-end">
							<span className="text-xs font-medium text-title-foreground tabular-nums">
								{currency}
								{payment.amount.toLocaleString("en-US")}
							</span>
							<span className="text-xs text-muted-foreground">
								{payment.when}
							</span>
						</span>
					</li>
				))}
			</ol>
		</section>
	);
};
