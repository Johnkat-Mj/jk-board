"use client";

import { Icon } from "@/components/jk/icon";
import { ToggleGroup, ToggleGroupItem } from "@/components/jk/toggle-group";

/** Le rail gris des onglets, et un fond qui glisse vers l'item actif. */
export const ToggleGroupSegmented = () => {
	return (
		<div className="flex flex-col items-center gap-4">
			<ToggleGroup
				aria-label="Range"
				appearance="segmented"
				defaultSelectedKeys={["week"]}
				disallowEmptySelection
				size="sm"
			>
				<ToggleGroupItem id="day">Day</ToggleGroupItem>
				<ToggleGroupItem id="week">Week</ToggleGroupItem>
				<ToggleGroupItem id="month">Month</ToggleGroupItem>
				<ToggleGroupItem id="year">Year</ToggleGroupItem>
			</ToggleGroup>
			<ToggleGroup
				aria-label="Layout"
				appearance="segmented"
				defaultSelectedKeys={["grid"]}
				disallowEmptySelection
				size="sm"
			>
				<ToggleGroupItem id="grid" aria-label="Grid">
					<Icon name="ph--squares-four" />
				</ToggleGroupItem>
				<ToggleGroupItem id="list" aria-label="List">
					<Icon name="ph--list" />
				</ToggleGroupItem>
			</ToggleGroup>
		</div>
	);
};
