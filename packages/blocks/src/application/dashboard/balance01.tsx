import { Badge } from "@/components/jk/badge";
import { Button } from "@/components/jk/button";
import { Card } from "@/components/jk/card";
import { Icon } from "@/components/jk/icon";

const balance = [12, 18, 15, 22, 19, 27, 24, 31, 28, 36, 33, 41];
const line = balance
	.map(
		(value, index) =>
			`${((index / (balance.length - 1)) * 300).toFixed(1)},${(64 - (value / 41) * 56).toFixed(1)}`,
	)
	.join(" L");

export const Balance01 = () => {
	return (
		<Card className="mx-auto flex w-full max-w-sm flex-col overflow-hidden [--ui-padding:0px]">
			<div className="flex flex-col gap-3 p-5 pb-0">
				<span className="flex items-center justify-between">
					<span className="text-sm text-muted-foreground">
						Available balance
					</span>
					<Badge variant="warning" className="gap-1.5">
						<span className="size-1.5 animate-pulse rounded-full bg-current" />
						In review
					</Badge>
				</span>
				<span className="text-4xl font-semibold tracking-tight text-title-foreground tabular-nums">
					€12,480<span className="text-muted-foreground">.20</span>
				</span>
				<span className="text-xs text-muted-foreground">
					<span className="font-medium text-success">+€3,214</span> since last
					week
				</span>
			</div>
			<svg
				viewBox="0 0 300 68"
				preserveAspectRatio="none"
				className="mt-2 h-20 w-full text-primary"
				aria-hidden="true"
			>
				<defs>
					<linearGradient id="jk-balance-fill" x1="0" x2="0" y1="0" y2="1">
						<stop offset="0" stopColor="currentColor" stopOpacity=".28" />
						<stop offset="1" stopColor="currentColor" stopOpacity="0" />
					</linearGradient>
				</defs>
				<path d={`M${line} L300,68 L0,68 Z`} fill="url(#jk-balance-fill)" />
				<path
					d={`M${line}`}
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					vectorEffect="non-scaling-stroke"
					strokeLinejoin="round"
				/>
			</svg>
			<div className="flex gap-2 border-t border-border bg-muted/40 p-3">
				<Button
					variant="outline"
					size="sm"
					className="flex-1 justify-center bg-background"
				>
					Statement
				</Button>
				<Button size="sm" className="flex-1 justify-center gap-1.5">
					<Icon name="ph--arrow-up-right" size="xs" />
					Withdraw
				</Button>
			</div>
		</Card>
	);
};
