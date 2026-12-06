"use client";

import { useState } from "react";
import { ListBox, type Selection } from "react-aria-components";
import { Autocomplete } from "@/components/jk/autocomplete";
import {
	DropdownDescription,
	DropdownItem,
	DropdownLabel,
} from "@/components/jk/dropdown";
import { SearchField, SearchInput } from "@/components/jk/search-field";

const people = [
	{ id: "maya", name: "Maya Chen", email: "maya@acme.dev" },
	{ id: "leo", name: "Léo Martin", email: "leo@acme.dev" },
	{ id: "amara", name: "Amara Okafor", email: "amara@acme.dev" },
	{ id: "jon", name: "Jon Park", email: "jon@acme.dev" },
	{ id: "sofia", name: "Sofia Álvarez", email: "sofia@acme.dev" },
	{ id: "kenji", name: "Kenji Watanabe", email: "kenji@acme.dev" },
];

/**
 * Composition inline (sans popover) : chercher et cocher des personnes. Le
 * filtre ignore les accents : « leo » trouve « Léo », « alvarez » trouve
 * « Álvarez ».
 */
export const AutocompletePeople = () => {
	const [selected, setSelected] = useState<Selection>(new Set(["leo"]));
	const count = selected === "all" ? people.length : selected.size;

	return (
		<div className="menu-surface w-full max-w-sm overflow-hidden rounded-(--radius-lg) border border-border bg-background">
			<Autocomplete>
				<SearchField aria-label="Search people" className="p-2">
					<SearchInput placeholder="Search by name or email" size="sm" />
				</SearchField>
				<ListBox
					aria-label="People"
					items={people}
					selectionMode="multiple"
					selectedKeys={selected}
					onSelectionChange={setSelected}
					className="grid max-h-64 grid-cols-[auto_1fr] gap-y-0.5 overflow-y-auto border-t border-border p-1 outline-hidden"
					renderEmptyState={() => (
						<p className="col-span-full px-3 py-6 text-center text-sm text-muted-foreground">
							Nobody matches
						</p>
					)}
				>
					{(p) => (
						<DropdownItem
							id={p.id}
							textValue={`${p.name} ${p.email}`}
							indicator="checkbox"
							indicatorPosition="start"
						>
							<DropdownLabel>{p.name}</DropdownLabel>
							<DropdownDescription>{p.email}</DropdownDescription>
						</DropdownItem>
					)}
				</ListBox>
			</Autocomplete>
			<p className="border-t border-border px-3 py-2 text-xs text-muted-foreground tabular-nums">
				{count} selected
			</p>
		</div>
	);
};
