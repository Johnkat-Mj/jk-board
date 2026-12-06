"use client";

import { useState } from "react";
import type { Selection } from "react-aria-components";
import { Label } from "@/components/jk/input";
import { Tag, TagCount, TagGroup, TagList } from "@/components/jk/tag-group";

const statuses = [
	{ id: "open", name: "Open", count: 12 },
	{ id: "review", name: "In review", count: 4 },
	{ id: "merged", name: "Merged", count: 31 },
	{ id: "closed", name: "Closed", count: 7 },
];

/** `selectionMode="multiple"` : les tags deviennent des filtres, une coche marque les actifs. */
export const TagGroupSelectable = () => {
	const [selected, setSelected] = useState<Selection>(
		new Set(["open", "review"]),
	);

	return (
		<div className="flex w-full max-w-sm flex-col gap-3">
			<TagGroup
				selectionMode="multiple"
				variant="outline"
				selectedKeys={selected}
				onSelectionChange={setSelected}
			>
				<Label>Status</Label>
				<TagList items={statuses}>
					{(s) => (
						<Tag textValue={s.name}>
							{s.name}
							<TagCount>{s.count}</TagCount>
						</Tag>
					)}
				</TagList>
			</TagGroup>
			<code className="text-muted-foreground text-xs">
				{JSON.stringify(selected === "all" ? "all" : [...selected])}
			</code>
		</div>
	);
};
