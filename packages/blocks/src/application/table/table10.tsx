import { Badge } from "@/components/jk/badge";
import { Button } from "@/components/jk/button";
import { Card } from "@/components/jk/card";
import { Checkbox } from "@/components/jk/checkbox";
import { Icon } from "@/components/jk/icon";
import { Input, InputGroup, InputLeading } from "@/components/jk/input";
import { cx } from "@/lib/utils";

const products = [
	{
		name: "Wireless Headphones",
		sku: "WH-1000",
		price: "$349",
		stock: 42,
		status: "active",
		sales: 1289,
	},
	{
		name: "Smart Watch Pro",
		sku: "SW-PRO",
		price: "$599",
		stock: 18,
		status: "active",
		sales: 2453,
	},
	{
		name: "Bluetooth Speaker",
		sku: "BS-200",
		price: "$129",
		stock: 0,
		status: "out-of-stock",
		sales: 897,
	},
	{
		name: "USB-C Hub 7in1",
		sku: "UC-7IN1",
		price: "$79",
		stock: 156,
		status: "active",
		sales: 3421,
	},
	{
		name: "Laptop Stand",
		sku: "LS-001A",
		price: "$89",
		stock: 5,
		status: "low-stock",
		sales: 567,
	},
	{
		name: "Ergonomic Mouse",
		sku: "EM-200",
		price: "$149",
		stock: 0,
		status: "discontinued",
		sales: 1234,
	},
	{
		name: "Mechanical Keyboard",
		sku: "MK-87",
		price: "$199",
		stock: 28,
		status: "active",
		sales: 1876,
	},
] as const;

const statuses = {
	active: { variant: "success", icon: "ph--check", label: "Active" },
	"out-of-stock": {
		variant: "destructive",
		icon: "ph--x",
		label: "Out of stock",
	},
	"low-stock": { variant: "warning", icon: "ph--warning", label: "Low stock" },
	discontinued: {
		variant: "secondary",
		icon: "ph--prohibit",
		label: "Discontinued",
	},
} as const;

const head = "py-3 px-4 text-xs uppercase tracking-wider text-muted-foreground";

const stockTone = (stock: number) =>
	stock === 0
		? "text-destructive"
		: stock < 10
			? "text-warning"
			: "text-foreground";

export const Table10 = () => {
	return (
		<div className="w-full max-w-7xl px-1 sm:px-4 mx-auto">
			<Card size="none" className="rounded-ui">
				<div className="p-4 flex items-center justify-between gap-4">
					<InputGroup className="flex-1 max-w-xs">
						<InputLeading absolute>
							<Icon
								name="ph--magnifying-glass"
								className="text-muted-foreground size-4"
							/>
						</InputLeading>
						<Input
							variant="unstyled"
							aria-label="Search products"
							placeholder="Search products..."
							className="ps-10"
						/>
					</InputGroup>
					<div className="flex items-center gap-2">
						<Button
							variant="outline"
							className="gap-1.5 sm:h-8 sm:px-3 sm:text-sm max-sm:size-8"
						>
							<Icon name="ph--funnel" className="size-4" />
							<span className="hidden sm:inline text-sm">Filters</span>
						</Button>
						<Button size="sm">
							<Icon name="ph--plus" className="size-4 mr-1" />
							Add product
						</Button>
					</div>
				</div>

				<div className="overflow-x-auto">
					<table className="w-full text-left">
						<thead>
							<tr className="border-y border-border bg-card">
								<th className={cx(head, "pr-0 w-8")}>
									<Checkbox aria-label="Select all products" />
								</th>
								<th className={cx(head, "min-w-40")}>Product</th>
								<th className={cx(head, "hidden sm:table-cell")}>SKU</th>
								<th className={head}>Price</th>
								<th className={head}>Stock</th>
								<th className={cx(head, "hidden md:table-cell")}>Status</th>
								<th className={cx(head, "hidden lg:table-cell")}>Sales</th>
								<th className="py-3 px-4 w-10">
									<span className="sr-only">Actions</span>
								</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-border">
							{products.map((product) => {
								const status = statuses[product.status];
								return (
									<tr
										key={product.sku}
										className="hover:bg-muted/30 transition-colors"
									>
										<td className="py-3 px-4 pr-0">
											<Checkbox aria-label={`Select ${product.name}`} />
										</td>
										<td className="py-3 px-4 font-medium text-sm text-foreground">
											{product.name}
										</td>
										<td className="py-3 px-4 text-sm text-muted-foreground hidden sm:table-cell">
											{product.sku}
										</td>
										<td className="py-3 px-4 text-sm font-semibold text-foreground">
											{product.price}
										</td>
										<td className="py-3 px-4">
											<span className={cx("text-sm", stockTone(product.stock))}>
												{product.stock}
											</span>
										</td>
										<td className="py-3 px-4 hidden md:table-cell">
											<Badge
												variant={status.variant}
												className="inline-flex items-center gap-1"
											>
												<Icon name={status.icon} className="size-3" />
												{status.label}
											</Badge>
										</td>
										<td className="py-3 px-4 text-sm text-muted-foreground hidden lg:table-cell">
											{product.sales.toLocaleString("en-US")}
										</td>
										<td className="py-3 px-4">
											<Button
												size="icon-xs"
												variant="ghost"
												aria-label="Product actions"
											>
												<Icon
													name="ph--dots-three-vertical"
													className="size-4"
												/>
											</Button>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
				<div className="p-4 flex items-center justify-between border-t border-border">
					<p className="text-sm text-muted-foreground">
						{products.length} products
					</p>
					<div className="flex items-center gap-2">
						<Button
							size="icon-sm"
							variant="ghost"
							aria-label="Previous"
							className="border border-input"
							isDisabled
						>
							<Icon name="ph--caret-left" className="size-3.5" />
						</Button>
						<Button
							size="icon-sm"
							variant="ghost"
							aria-label="Next"
							className="border border-input"
						>
							<Icon name="ph--caret-right" className="size-3.5" />
						</Button>
					</div>
				</div>
			</Card>
		</div>
	);
};
