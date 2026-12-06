import { Card } from "../jk/card";
import { Icon } from "../jk/icon";
import { Link } from "../jk/link";
import { topProducts } from "../data/dashboard-data";

export const TopProducts = () => (
	<Card size="none" className="flex h-full flex-col">
		<div className="flex items-center justify-between gap-3 px-5 pt-5 pb-3">
			<div>
				<h2 className="text-sm font-semibold text-title-foreground">
					Top products
				</h2>
				<p className="mt-1 text-xs text-muted-foreground">Ranked by revenue</p>
			</div>
			<Link href="#" className="text-xs font-medium">
				View report
			</Link>
		</div>
		<ol className="flex flex-col px-2 pb-2">
			{topProducts.map((product, index) => (
				<li
					key={product.name}
					className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-muted/60"
				>
					<span className="w-4 text-center text-xs font-semibold text-muted-foreground tabular-nums">
						{index + 1}
					</span>
					<span className="grid size-9 shrink-0 place-items-center rounded-xl bg-chart-1/10 text-chart-1">
						<Icon name={product.icon} />
					</span>
					<div className="min-w-0 flex-1">
						<p className="truncate text-sm font-medium text-title-foreground">
							{product.name}
						</p>
						<p className="text-xs text-muted-foreground tabular-nums">
							{product.sold} sold · {product.revenue}
						</p>
					</div>
					<div className="text-right">
						<span className="block text-xs font-semibold text-success-text tabular-nums">
							{product.growth}
						</span>
						<span
							className={
								product.stock < 10
									? "text-xs text-destructive-text tabular-nums"
									: "text-xs text-muted-foreground tabular-nums"
							}
						>
							{product.stock} in stock
						</span>
					</div>
				</li>
			))}
		</ol>
	</Card>
);
