"use client";

import { useState } from "react";
import type { Key } from "react-aria-components";
import { ToggleGroup, ToggleGroupItem } from "@/components/jk/toggle-group";

const days = [
	{ id: "mon", short: "M", name: "Monday" },
	{ id: "tue", short: "T", name: "Tuesday" },
	{ id: "wed", short: "W", name: "Wednesday" },
	{ id: "thu", short: "T", name: "Thursday" },
	{ id: "fri", short: "F", name: "Friday" },
	{ id: "sat", short: "S", name: "Saturday" },
	{ id: "sun", short: "S", name: "Sunday" },
];

/** `selectionMode="multiple"` : la valeur est un ensemble de cles. */
export const ToggleGroupMultiple = () => {
	const [selected, setSelected] = useState<Set<Key>>(
		new Set(["mon", "wed", "fri"]),
	);
	const names = days.filter((d) => selected.has(d.id)).map((d) => d.name);

	return (
		<div className="flex flex-col items-center gap-3">
			<ToggleGroup
				aria-label="Repeat on"
				selectionMode="multiple"
				variant="solid"
				selectedKeys={selected}
				onSelectionChange={setSelected}
				size="sm"
			>
				{days.map((d) => (
					<ToggleGroupItem key={d.id} id={d.id} aria-label={d.name}>
						{d.short}
					</ToggleGroupItem>
				))}
			</ToggleGroup>
			<p className="text-muted-foreground text-sm">
				{names.length ? `Repeats every ${names.join(", ")}` : "Never repeats"}
			</p>
		</div>
	);
};
