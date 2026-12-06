import { Button } from "#/components/jk/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "#/components/jk/select";

const comparisons = [
	{ id: "previous", label: "vs. Previous period" },
	{ id: "last-year", label: "vs. Same period last year" },
];

const periods = [
	{ id: "30d", label: "Last 30 days" },
	{ id: "6m", label: "Last 6 months" },
	{ id: "12m", label: "Last 12 months" },
];

/** Selecteur en pilule, comme les filtres de la maquette. */
function PillSelect({
	label,
	icon,
	items,
	defaultKey,
}: {
	label: string;
	icon: string;
	items: { id: string; label: string }[];
	defaultKey: string;
}) {
	return (
		<Select aria-label={label} defaultSelectedKey={defaultKey}>
			<SelectTrigger
				// Meme hauteur que le bouton `sm` voisin (h-9).
				size="none"
				className="h-9 w-auto rounded-full bg-card px-3 text-sm text-subtitle-foreground"
				prefix={
					<span aria-hidden="true" className={`iconify flex size-4 ${icon}`} />
				}
			/>
			<SelectContent items={items} popover={{ placement: "bottom end" }}>
				{(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
			</SelectContent>
		</Select>
	);
}

export function PageHeader() {
	return (
		<div className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
			<div className="flex flex-col gap-1.5">
				<h1 className="text-xl font-medium tracking-tight text-title-foreground">
					Analytics
				</h1>
				<p className="text-sm text-muted-foreground">
					Explore every metric across campaigns, audience and revenue.
				</p>
			</div>

			<div className="flex flex-wrap items-center gap-2">
				<PillSelect
					label="Comparison"
					icon="ph--arrows-down-up"
					items={comparisons}
					defaultKey="previous"
				/>
				<PillSelect
					label="Period"
					icon="ph--calendar-blank"
					items={periods}
					defaultKey="12m"
				/>
				<Button size="sm" radius="full" className="shadow-md">
					<span
						aria-hidden="true"
						className="iconify ph--bookmark-simple size-4"
					/>
					Save view
				</Button>
			</div>
		</div>
	);
}
