import { cx } from "@/lib/utils";

const compare = "vs last period";
const metrics = [
	{
		label: "Collected",
		value: "€36,400",
		delta: "+18%",
		good: true,
		trend: [58, 67, 61, 78, 72, 83, 81, 92, 86, 100],
	},
	{
		label: "Invoiced",
		value: "€52,100",
		delta: "+9%",
		good: true,
		trend: [58, 65, 60, 73, 69, 79, 77, 85, 90, 100],
	},
	{
		label: "Avg. days to pay",
		value: "18 d",
		delta: "−3 d",
		good: true,
		trend: [100, 96, 92, 88, 88, 85, 81, 77, 73, 69],
	},
	{
		label: "Recurring",
		value: "€14,200",
		delta: "+€1.8k",
		good: true,
		trend: [64, 64, 71, 79, 79, 86, 86, 93, 93, 100],
	},
	{
		label: "Collection rate",
		value: "94%",
		delta: "−1 pt",
		good: false,
		trend: [100, 99, 100, 99, 100, 99, 99, 98, 99, 98],
	},
];

export const Metrics01 = () => {
	return (
		<section
			aria-label="Key figures"
			className="grid grid-cols-2 overflow-hidden rounded-card bg-background ring-1 ring-border md:grid-cols-3 xl:grid-cols-5"
		>
			{metrics.map((metric) => {
				const max = Math.max(...metric.trend);
				return (
					<div
						key={metric.label}
						className="flex flex-col gap-2 border-border p-4 not-last:border-b xl:border-b-0 xl:not-first:border-s"
					>
						<span className="font-mono text-[11px] font-medium tracking-[.08em] text-muted-foreground uppercase">
							{metric.label}
						</span>
						<span className="flex items-end justify-between gap-2">
							<span className="text-xl leading-none font-medium tracking-tight text-title-foreground tabular-nums">
								{metric.value}
							</span>
							<span
								className="flex h-5 items-end gap-0.5"
								role="img"
								aria-label={`${metric.label} trend`}
							>
								{metric.trend.map((bar, index) => (
									<span
										// biome-ignore lint/suspicious/noArrayIndexKey: barres statiques, ordre fixe
										key={index}
										className={cx(
											"w-[3px] rounded-[1px]",
											index === metric.trend.length - 1
												? "bg-primary"
												: "bg-border-strong",
										)}
										style={{ height: `${Math.round((bar / max) * 100)}%` }}
									/>
								))}
							</span>
						</span>
						<span
							className={cx(
								"font-mono text-[11px] font-medium",
								metric.good ? "text-title-foreground" : "text-primary",
							)}
						>
							{metric.delta}{" "}
							<span className="text-muted-foreground">{compare}</span>
						</span>
					</div>
				);
			})}
		</section>
	);
};
