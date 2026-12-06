"use client";

import { useState } from "react";
import { type Key, Toolbar } from "react-aria-components";
import { Icon } from "@/components/jk/icon";
import { ToggleGroup, ToggleGroupItem } from "@/components/jk/toggle-group";

/**
 * Deux groupes dans une Toolbar : le style (plusieurs a la fois) et
 * l'alignement (un seul, jamais vide). Tab passe d'un groupe a l'autre,
 * les fleches parcourent les boutons.
 */
export const DemoToggleGroup = () => {
	const [marks, setMarks] = useState<Set<Key>>(new Set(["bold"]));
	const [align, setAlign] = useState<Set<Key>>(new Set(["left"]));
	const textAlign = [...align][0] as "left" | "center" | "right";

	return (
		<div className="flex flex-col items-center gap-4">
			<Toolbar aria-label="Text formatting" className="flex items-center gap-2">
				<ToggleGroup
					aria-label="Text style"
					selectionMode="multiple"
					selectedKeys={marks}
					onSelectionChange={setMarks}
					size="sm"
				>
					<ToggleGroupItem id="bold" aria-label="Bold">
						<Icon name="ph--text-b" />
					</ToggleGroupItem>
					<ToggleGroupItem id="italic" aria-label="Italic">
						<Icon name="ph--text-italic" />
					</ToggleGroupItem>
					<ToggleGroupItem id="underline" aria-label="Underline">
						<Icon name="ph--text-underline" />
					</ToggleGroupItem>
					<ToggleGroupItem id="strike" aria-label="Strikethrough">
						<Icon name="ph--text-strikethrough" />
					</ToggleGroupItem>
				</ToggleGroup>
				<ToggleGroup
					aria-label="Alignment"
					selectedKeys={align}
					onSelectionChange={setAlign}
					disallowEmptySelection
					size="sm"
				>
					<ToggleGroupItem id="left" aria-label="Align left">
						<Icon name="ph--text-align-left" />
					</ToggleGroupItem>
					<ToggleGroupItem id="center" aria-label="Align center">
						<Icon name="ph--text-align-center" />
					</ToggleGroupItem>
					<ToggleGroupItem id="right" aria-label="Align right">
						<Icon name="ph--text-align-right" />
					</ToggleGroupItem>
				</ToggleGroup>
			</Toolbar>
			<p
				className="w-72 rounded-(--radius-ui) border border-dashed border-border bg-background px-3.5 py-3 text-sm text-title-foreground"
				style={{
					fontWeight: marks.has("bold") ? 650 : 400,
					fontStyle: marks.has("italic") ? "italic" : "normal",
					textDecoration:
						[
							marks.has("underline") && "underline",
							marks.has("strike") && "line-through",
						]
							.filter(Boolean)
							.join(" ") || "none",
					textAlign,
				}}
			>
				Ship components, not configuration.
			</p>
		</div>
	);
};
