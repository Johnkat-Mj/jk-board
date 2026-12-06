"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/jk/toggle-group";

/** `isDisabled` sur un item le saute au clavier ; sur le groupe, fige tout. */
export const ToggleGroupDisabled = () => {
	return (
		<div className="flex flex-col items-center gap-4">
			<ToggleGroup
				aria-label="Billing period"
				appearance="segmented"
				defaultSelectedKeys={["monthly"]}
				disallowEmptySelection
				size="sm"
			>
				<ToggleGroupItem id="monthly">Monthly</ToggleGroupItem>
				<ToggleGroupItem id="yearly">Yearly</ToggleGroupItem>
				<ToggleGroupItem id="lifetime" isDisabled>
					Lifetime
				</ToggleGroupItem>
			</ToggleGroup>
			<ToggleGroup
				aria-label="Environment"
				defaultSelectedKeys={["production"]}
				isDisabled
				size="sm"
			>
				<ToggleGroupItem id="preview">Preview</ToggleGroupItem>
				<ToggleGroupItem id="production">Production</ToggleGroupItem>
			</ToggleGroup>
		</div>
	);
};
