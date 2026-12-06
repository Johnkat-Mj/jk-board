import { useState } from "react";
import { cx } from "@/lib/utils";

const currency = "€";
const months = [
	"Nov",
	"Dec",
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
];
const cashIn = [82, 101, 72, 88, 109, 96, 117, 104, 125, 93, 130, 96];
const cashOut = [37, 40, 35, 37, 42, 40, 45, 42, 48, 50, 45, 42];

const width = 800;
const up = 120;
const mid = up + 16;
const slot = width / Math.max(cashIn.length, 1);
const top = Math.max(...cashIn, 1);
const last = cashIn.length - 1;

const points = cashIn.map((value, i) => ({
	x: Number((i * slot + slot / 2).toFixed(1)),
	y: Number((mid - ((value - (cashOut[i] ?? 0)) / top) * up).toFixed(1)),
}));
const path = points.map((p, i) => `${i ? "L" : "M"}${p.x},${p.y}`).join(" ");

export const Cashflow01 = () => {
	const [active, setActive] = useState(last);
	const inValue = cashIn[active] ?? 0;
	const outValue = cashOut[active] ?? 0;

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: survol purement visuel
		<section
			onMouseLeave={() => setActive(last)}
			className="flex flex-col gap-4 rounded-card bg-background p-5 ring-1 ring-border"
		>
			<div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
				<h2 className="text-sm font-medium text-title-foreground">
					Cash in ↑ out ↓
				</h2>
				<span className="text-xs text-muted-foreground">
					last {cashIn.length} months, in thousands
				</span>
				<span className="ms-auto flex flex-wrap gap-3.5 text-xs text-muted-foreground">
					<span className="flex items-center gap-1.5">
						<span className="size-2 rounded-[2px] bg-title-foreground" />
						Collected
					</span>
					<span className="flex items-center gap-1.5">
						<span className="size-2 rounded-[2px] bg-border-strong" />
						Expenses
					</span>
					<span className="flex items-center gap-1.5">
						<span className="w-3 border-t-[1.5px] border-dashed border-primary" />
						Net
					</span>
				</span>
			</div>

			<span
				className="flex items-baseline gap-4 text-xs text-muted-foreground tabular-nums"
				aria-live="polite"
			>
				<span className="font-medium text-title-foreground">
					{months[active]}
				</span>
				<span>
					in{" "}
					<b className="font-medium text-title-foreground">
						{currency}
						{inValue}k
					</b>
				</span>
				<span>
					out{" "}
					<b className="font-medium text-title-foreground">
						{currency}
						{outValue}k
					</b>
				</span>
				<span>
					net{" "}
					<b className="font-medium text-primary">
						{currency}
						{inValue - outValue}k
					</b>
				</span>
			</span>

			<svg
				viewBox={`0 0 ${width} ${mid + 62}`}
				className="w-full"
				role="img"
				aria-label="Cash collected and spent per month"
			>
				<line
					x1="0"
					x2={width}
					y1={mid}
					y2={mid}
					className="stroke-border-strong"
				/>
				{cashIn.map((value, i) => {
					const x = Number((i * slot + (slot - 18) / 2).toFixed(1));
					return (
						// biome-ignore lint/a11y/noStaticElementInteractions: survol purement visuel
						<g
							key={months[i]}
							onMouseEnter={() => setActive(i)}
							className="cursor-default"
						>
							<rect
								x={Number((i * slot).toFixed(1))}
								y="0"
								width={Number(slot.toFixed(1))}
								height={mid + 62}
								fill="transparent"
							/>
							<rect
								x={x}
								y={Number((mid - (value / top) * up - 1).toFixed(1))}
								width="18"
								height={Number(((value / top) * up).toFixed(1))}
								rx="2"
								className={cx(
									"transition-colors",
									active === i
										? "fill-title-foreground"
										: "fill-title-foreground/70",
								)}
							/>
							<rect
								x={x}
								y={mid + 1}
								width="18"
								height={Number((((cashOut[i] ?? 0) / top) * up).toFixed(1))}
								rx="2"
								className="fill-border-strong"
							/>
							<text
								x={x + 9}
								y={mid + 58}
								textAnchor="middle"
								className={cx(
									"font-mono text-[10px]",
									active === i
										? "fill-title-foreground"
										: "fill-muted-foreground",
								)}
							>
								{(months[i] ?? "").slice(0, 1)}
							</text>
						</g>
					);
				})}
				<path
					d={path}
					fill="none"
					className="pointer-events-none stroke-primary"
					strokeWidth="1.5"
					strokeDasharray="3 3"
				/>
				{points.map((point, i) => (
					<circle
						key={months[i]}
						cx={point.x}
						cy={point.y}
						r={active === i ? 4 : 2.4}
						className="pointer-events-none fill-background stroke-primary transition-[r]"
						strokeWidth="1.5"
					/>
				))}
			</svg>
		</section>
	);
};
