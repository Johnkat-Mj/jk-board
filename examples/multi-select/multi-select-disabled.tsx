"use client";

import { Label } from "@/components/jk/input";
import {
	MultiSelect,
	MultiSelectContent,
	MultiSelectItem,
} from "@/components/jk/multi-select";

const plans = [
	{ id: "starter", name: "Starter" },
	{ id: "team", name: "Team" },
	{ id: "business", name: "Business" },
	{ id: "enterprise", name: "Enterprise" },
];

const languages = [
	{ id: "ts", name: "TypeScript" },
	{ id: "go", name: "Go" },
	{ id: "py", name: "Python" },
];

/** `disabledKeys` grise des options ; `isDisabled` fige tout le champ. */
export const MultiSelectDisabled = () => {
	return (
		<div className="flex w-full max-w-sm flex-col gap-6">
			<MultiSelect
				className="w-full"
				defaultValue={["team"]}
				disabledKeys={["enterprise"]}
				placeholder="Select plans"
				isSearchable={false}
			>
				<Label>Available on</Label>
				<MultiSelectContent items={plans}>
					{(item) => (
						<MultiSelectItem id={item.id}>{item.name}</MultiSelectItem>
					)}
				</MultiSelectContent>
			</MultiSelect>
			<MultiSelect className="w-full" defaultValue={["ts", "go"]} isDisabled>
				<Label>SDK languages</Label>
				<MultiSelectContent items={languages}>
					{(item) => (
						<MultiSelectItem id={item.id}>{item.name}</MultiSelectItem>
					)}
				</MultiSelectContent>
			</MultiSelect>
		</div>
	);
};
