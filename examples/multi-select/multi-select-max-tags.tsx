"use client";

import { Label } from "@/components/jk/input";
import {
	MultiSelect,
	MultiSelectContent,
	MultiSelectItem,
} from "@/components/jk/multi-select";

const labels = [
	{ id: "bug", name: "bug" },
	{ id: "regression", name: "regression" },
	{ id: "performance", name: "performance" },
	{ id: "accessibility", name: "accessibility" },
	{ id: "design", name: "design" },
	{ id: "docs", name: "docs" },
	{ id: "good-first-issue", name: "good first issue" },
	{ id: "needs-triage", name: "needs triage" },
];

/** `maxVisibleTags` : le champ garde sa hauteur, le reste se resume en « +N more ». */
export const MultiSelectMaxTags = () => {
	return (
		<MultiSelect
			className="w-full max-w-sm"
			defaultValue={[
				"bug",
				"regression",
				"performance",
				"accessibility",
				"docs",
			]}
			maxVisibleTags={2}
			placeholder="Add labels"
			searchPlaceholder="Filter labels"
		>
			<Label>Labels</Label>
			<MultiSelectContent items={labels}>
				{(item) => <MultiSelectItem id={item.id}>{item.name}</MultiSelectItem>}
			</MultiSelectContent>
		</MultiSelect>
	);
};
