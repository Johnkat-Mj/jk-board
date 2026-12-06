import { Button, buttonVariants } from "@/components/jk/button";
import { Card } from "@/components/jk/card";
import { Icon } from "@/components/jk/icon";
import {
	Menu,
	MenuContent,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuSeparator,
	MenuShortcut,
	MenuTrigger,
} from "@/components/jk/menu";

const lines = [
	["Packaging refresh", "€4,800"],
	["Illustrations ×6", "€1,200"],
];

const actions = [
	{ icon: "ph--pencil-simple", label: "Edit invoice", keys: "⌘E" },
	{ icon: "ph--copy", label: "Duplicate", keys: "⌘D" },
	{ icon: "ph--arrow-counter-clockwise", label: "Refund", keys: null },
	{ icon: "ph--link", label: "Copy payment link", keys: "⌘L" },
];

export const Invoice01 = () => {
	return (
		<Card
			fill="gray"
			className="mx-auto flex w-full max-w-sm flex-col gap-4 [--ui-padding:--spacing(4)]"
		>
			<div className="relative flex flex-col gap-4 rounded-[calc(var(--radius-card)-var(--spacing)*2)] bg-background p-5 shadow-[0_1px_2px_rgb(0_0_0/.06),0_12px_28px_-14px_rgb(0_0_0/.25)] ring-1 ring-border">
				<span className="absolute top-[5.5rem] right-5 rotate-[-10deg] rounded-[6px] border-2 border-success px-2 py-0.5 font-mono text-[11px] font-semibold tracking-[.14em] text-success uppercase">
					Paid
				</span>
				<span className="flex items-start justify-between">
					<span className="flex items-center gap-2">
						<span className="flex size-7 items-center justify-center rounded-[calc(var(--radius-ui)-2px)] bg-title-foreground text-background">
							<Icon name="ph--receipt" size="xs" />
						</span>
						<span className="text-sm font-semibold text-title-foreground">
							Northlight
						</span>
					</span>
					<span className="flex flex-col items-end">
						<span className="font-mono text-[10.5px] tracking-[.1em] text-muted-foreground uppercase">
							Invoice
						</span>
						<span className="font-mono text-xs text-title-foreground">
							LDG-0427
						</span>
					</span>
				</span>
				<span className="flex flex-col text-xs">
					<span className="text-muted-foreground">Billed to</span>
					<span className="font-medium text-title-foreground">Soylent Co.</span>
				</span>
				<table className="w-full text-xs">
					<thead>
						<tr className="border-b border-border text-muted-foreground">
							<th className="pb-1.5 text-start font-normal">Item</th>
							<th className="pb-1.5 text-end font-normal">Amount</th>
						</tr>
					</thead>
					<tbody className="text-title-foreground">
						{lines.map(([item, amount]) => (
							<tr key={item} className="border-b border-border">
								<td className="py-1.5">{item}</td>
								<td className="py-1.5 text-end tabular-nums">{amount}</td>
							</tr>
						))}
						<tr>
							<td className="pt-1.5 text-muted-foreground">VAT 20%</td>
							<td className="pt-1.5 text-end tabular-nums">€1,200</td>
						</tr>
					</tbody>
				</table>
				<span className="flex items-baseline justify-between border-t border-title-foreground pt-2">
					<span className="text-xs font-medium text-title-foreground">
						Total
					</span>
					<span className="text-lg font-semibold text-title-foreground tabular-nums">
						€7,200
					</span>
				</span>
			</div>
			<div className="flex gap-2">
				<Button
					variant="outline"
					size="sm"
					className="flex-1 justify-center gap-1.5 bg-background"
				>
					<Icon name="ph--download-simple" size="xs" />
					PDF
				</Button>
				<Button size="sm" className="flex-1 justify-center gap-1.5">
					<Icon name="ph--paper-plane-tilt" size="xs" />
					Send receipt
				</Button>
				<Menu>
					<MenuTrigger
						aria-label="More actions"
						className={buttonVariants({
							variant: "outline",
							size: "icon-sm",
							className: "size-8 shrink-0 bg-background",
						})}
					>
						<Icon name="ph--dots-three" />
					</MenuTrigger>
					<MenuContent popover={{ placement: "bottom end" }} className="w-56">
						{actions.map((action) => (
							<MenuItem key={action.label}>
								<MenuIcon aria-hidden="true">
									<Icon name={action.icon} />
								</MenuIcon>
								<MenuLabel>{action.label}</MenuLabel>
								{action.keys && <MenuShortcut>{action.keys}</MenuShortcut>}
							</MenuItem>
						))}
						<MenuSeparator />
						<MenuItem variant="destructive">
							<MenuIcon aria-hidden="true">
								<Icon name="ph--trash" className="text-current" />
							</MenuIcon>
							<MenuLabel>Void invoice</MenuLabel>
						</MenuItem>
					</MenuContent>
				</Menu>
			</div>
		</Card>
	);
};
