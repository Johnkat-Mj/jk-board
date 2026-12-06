"use client";

import { useState } from "react";
import type { Key } from "react-aria-components";
import { Button } from "@/components/jk/button";
import { Label } from "@/components/jk/input";
import {
	MultiSelect,
	MultiSelectContent,
	MultiSelectItem,
} from "@/components/jk/multi-select";

const regions = [
	{ id: "eu-west", name: "Europe (Paris)" },
	{ id: "eu-central", name: "Europe (Frankfurt)" },
	{ id: "us-east", name: "US East (Virginia)" },
	{ id: "us-west", name: "US West (Oregon)" },
	{ id: "af-south", name: "Africa (Cape Town)" },
	{ id: "ap-south", name: "Asia Pacific (Mumbai)" },
];

/** `value` et `onChange` : la selection vit dans l'etat du composant parent. */
export const MultiSelectControlled = () => {
	const [value, setValue] = useState<Key[]>(["eu-west", "af-south"]);

	return (
		<div className="flex w-full max-w-sm flex-col gap-3">
			<MultiSelect
				className="w-full"
				value={value}
				onChange={setValue}
				placeholder="No region"
				searchPlaceholder="Search regions"
			>
				<Label>Deploy to</Label>
				<MultiSelectContent items={regions}>
					{(item) => (
						<MultiSelectItem id={item.id}>{item.name}</MultiSelectItem>
					)}
				</MultiSelectContent>
			</MultiSelect>
			<div className="flex items-center justify-between text-muted-foreground text-sm">
				<span>
					{value.length} region{value.length === 1 ? "" : "s"} selected
				</span>
				<Button
					variant="link"
					size="xs"
					onPress={() => setValue([])}
					isDisabled={value.length === 0}
				>
					Clear
				</Button>
			</div>
		</div>
	);
};
