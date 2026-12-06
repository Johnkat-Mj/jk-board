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
	{ id: "none", label: "No comparison" },
];

const periods = [
	{ id: "30d", label: "Last 30 days" },
	{ id: "6m", label: "Last 6 months" },
	{ id: "12m", label: "Last 12 months" },
];

export function PageHeader() {
	return (
		<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
			<div className="flex flex-col gap-1">
				<h1 className="text-base font-medium tracking-tight text-title-foreground">
					Analytics
				</h1>
				<p className="text-sm text-muted-foreground">
					Explore every metric across campaigns, audience and revenue.
				</p>
			</div>

			<div className="flex flex-wrap items-center gap-2">
				<Select
					aria-label="Comparison"
					defaultSelectedKey="previous"
					className="w-full sm:w-52"
				>
					<SelectTrigger
						size="sm"
						prefix={
							<span
								aria-hidden="true"
								className="iconify ph--arrows-down-up flex size-4"
							/>
						}
					/>
					<SelectContent items={comparisons}>
						{(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
					</SelectContent>
				</Select>
				<Select
					aria-label="Period"
					defaultSelectedKey="12m"
					className="min-w-0 flex-1 sm:w-44 sm:flex-none"
				>
					<SelectTrigger
						size="sm"
						prefix={
							<span
								aria-hidden="true"
								className="iconify ph--calendar-blank flex size-4"
							/>
						}
					/>
					<SelectContent items={periods}>
						{(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
					</SelectContent>
				</Select>
				<Button variant="outline" size="sm">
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
