"use client";

import { useState } from "react";
import type { Key } from "react-aria-components";
import { ToggleGroup, ToggleGroupItem } from "@/components/jk/toggle-group";

const items = [
	"Atlas",
	"Billing v2",
	"Onboarding",
	"Search",
	"Tokens",
	"Mobile",
];

/**
 * Composition : un selecteur de vue segmente pilote l'affichage, en grille
 * ou en liste. `disallowEmptySelection` garde toujours une vue active.
 */
export const ToggleGroupView = () => {
	const [view, setView] = useState<Set<Key>>(new Set(["grid"]));
	const grid = view.has("grid");
	return (
		<div className="flex w-full max-w-md flex-col gap-3">
			<div className="flex items-center justify-between">
				<p className="text-sm font-medium text-title-foreground">Projects</p>
				<ToggleGroup
					aria-label="View"
					appearance="segmented"
					size="sm"
					selectedKeys={view}
					onSelectionChange={setView}
					disallowEmptySelection
				>
					<ToggleGroupItem id="grid">
						<span
							aria-hidden="true"
							className="iconify ph--squares-four size-4"
						/>{" "}
						Grid
					</ToggleGroupItem>
					<ToggleGroupItem id="list">
						<span aria-hidden="true" className="iconify ph--list size-4" /> List
					</ToggleGroupItem>
				</ToggleGroup>
			</div>
			<ul
				className={
					grid
						? "grid grid-cols-3 gap-2"
						: "flex flex-col divide-y divide-border rounded-(--radius-lg) border border-border"
				}
			>
				{items.map((name) => (
					<li
						key={name}
						className={
							grid
								? "flex aspect-[4/3] items-end rounded-(--radius-lg) border border-border bg-muted/40 p-2 text-sm font-medium text-title-foreground"
								: "px-3 py-2 text-sm text-title-foreground"
						}
					>
						{name}
					</li>
				))}
			</ul>
		</div>
	);
};
