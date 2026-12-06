"use client";

import { useState } from "react";
import type { Key } from "react-aria-components";
import {
	ComboBox,
	ComboBoxContent,
	ComboBoxInput,
	ComboBoxItem,
} from "@/components/jk/combo-box";
import { Label } from "@/components/jk/input";

const statuses = [
	{ id: "backlog", name: "Backlog", dot: "bg-zinc-400" },
	{ id: "todo", name: "To do", dot: "bg-sky-500" },
	{ id: "progress", name: "In progress", dot: "bg-amber-500" },
	{ id: "review", name: "In review", dot: "bg-violet-500" },
	{ id: "done", name: "Done", dot: "bg-emerald-500" },
];

/**
 * Indicateur personnalise a gauche, sur un item : la pastille de statut
 * devient la marque de selection, et `indicator="none"` sur la liste laisse
 * la couleur de l'item faire le reste.
 */
export const ComboboxCustomIndicator = () => {
	const [key, setKey] = useState<Key | null>("progress");
	return (
		<ComboBox
			selectedKey={key}
			onSelectionChange={setKey}
			allowsCustomValue={false}
			className="flex max-w-xs flex-col gap-2"
		>
			<Label>Status</Label>
			<ComboBoxInput placeholder="Set status" />
			<ComboBoxContent items={statuses} indicatorPosition="start">
				{(s) => (
					<ComboBoxItem
						id={s.id}
						textValue={s.name}
						indicator="radio"
						indicatorIcon={<span className={`size-2 rounded-full ${s.dot}`} />}
					>
						{s.name}
					</ComboBoxItem>
				)}
			</ComboBoxContent>
		</ComboBox>
	);
};
