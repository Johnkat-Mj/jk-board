"use client";

import { useState } from "react";
import type { Selection } from "react-aria-components";
import { Description, Label } from "@/components/jk/input";
import { Tag, TagGroup, TagList } from "@/components/jk/tag-group";

const jobs = [
	{
		id: 1,
		title: "Senior Frontend Engineer",
		type: "full",
		remote: true,
		level: "senior",
	},
	{
		id: 2,
		title: "Product Designer",
		type: "contract",
		remote: true,
		level: "mid",
	},
	{
		id: 3,
		title: "Backend Engineer",
		type: "full",
		remote: false,
		level: "mid",
	},
	{
		id: 4,
		title: "Design Engineer",
		type: "part",
		remote: true,
		level: "junior",
	},
];

/**
 * Des filtres en tags : selection multiple pour le type de contrat, simple
 * pour le niveau. Les fleches parcourent les tags, Espace selectionne.
 */
export const TagGroupFilters = () => {
	const [types, setTypes] = useState<Selection>(new Set(["full", "contract"]));
	const [level, setLevel] = useState<Selection>(new Set());
	const lv = [...(level as Set<string>)][0];
	const results = jobs.filter(
		(j) =>
			(types === "all" || types.size === 0 || types.has(j.type)) &&
			(!lv || j.level === lv),
	);

	return (
		<div className="flex w-full max-w-md flex-col gap-5">
			<TagGroup
				selectionMode="multiple"
				selectedKeys={types}
				onSelectionChange={setTypes}
				variant="soft"
			>
				<Label>Employment type</Label>
				<TagList>
					<Tag id="full">Full-time</Tag>
					<Tag id="part">Part-time</Tag>
					<Tag id="contract">Contract</Tag>
				</TagList>
			</TagGroup>
			<TagGroup
				selectionMode="single"
				selectedKeys={level}
				onSelectionChange={setLevel}
			>
				<Label>Level</Label>
				<TagList>
					<Tag id="junior">Junior</Tag>
					<Tag id="mid">Mid</Tag>
					<Tag id="senior">Senior</Tag>
				</TagList>
				<Description>Pick one, or none for all levels.</Description>
			</TagGroup>
			<ul
				className="flex flex-col gap-1 border-t border-border pt-3 text-sm"
				aria-live="polite"
			>
				{results.map((j) => (
					<li key={j.id} className="flex items-center justify-between">
						<span className="text-title-foreground">{j.title}</span>
						{j.remote && (
							<span className="text-xs text-muted-foreground">Remote</span>
						)}
					</li>
				))}
				{results.length === 0 && (
					<li className="text-muted-foreground">No job matches.</li>
				)}
			</ul>
		</div>
	);
};
