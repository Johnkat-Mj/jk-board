import { Button } from "#/components/jk/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "#/components/jk/select";
import { ranges } from "#/data/lms";

export function PageHeader({
	range,
	onRangeChange,
}: {
	range: string;
	onRangeChange: (range: string) => void;
}) {
	return (
		<div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pb-1">
			<h1 className="text-2xl font-semibold tracking-tight text-title-foreground sm:text-[1.75rem]/9">
				Overview
			</h1>
			<div className="flex items-center gap-3">
				<Select
					aria-label="Period"
					selectedKey={range}
					onSelectionChange={(key) => onRangeChange(String(key))}
				>
					<SelectTrigger
						size="none"
						className="h-10 w-38 bg-card px-3 text-sm font-medium"
					/>
					<SelectContent items={ranges} popover={{ placement: "bottom end" }}>
						{(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
					</SelectContent>
				</Select>
				<Button>New course</Button>
			</div>
		</div>
	);
}
