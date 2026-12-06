"use client";

import { useState } from "react";
import { Button, ComboBox, ListBox } from "react-aria-components";
import { DropdownItem } from "@/components/jk/dropdown";
import { Label } from "@/components/jk/input";
import { PopoverContent } from "@/components/jk/popover";
import {
	ComboBoxTokenFieldValue,
	Token,
	TokenField,
} from "@/components/jk/token-field";

const people = [
	{ id: "maya", name: "Maya Chen" },
	{ id: "leo", name: "Léo Martin" },
	{ id: "amara", name: "Amara Okafor" },
	{ id: "jon", name: "Jon Park" },
	{ id: "sofia", name: "Sofia Álvarez" },
	{ id: "kenji", name: "Kenji Watanabe" },
	{ id: "grace", name: "Grace Hopper" },
];
const nameOf = (key: unknown) =>
	people.find((p) => p.id === key)?.name ?? String(key);

/**
 * Un ComboBox multiple dont le champ est un TokenField : les personnes
 * choisies deviennent des jetons dans le champ, on continue de taper pour en
 * chercher d'autres, Retour arriere retire le dernier.
 */
export const TokenFieldCombobox = () => {
	const [value, setValue] = useState(() =>
		new ComboBoxTokenFieldValue([]).setSelectedKeys(["maya"], nameOf),
	);

	return (
		<ComboBox
			selectionMode="multiple"
			value={value.getSelectedKeys()}
			inputValue={value.getInputValue()}
			onChange={(keys) =>
				setValue(value.setSelectedKeys(keys as string[], nameOf))
			}
			className="flex w-full max-w-md flex-col gap-2"
		>
			<Label>Reviewers</Label>
			<div className="relative">
				<TokenField
					value={value}
					onChange={setValue}
					placeholder="Add people"
					inputClassName="pe-10"
				>
					{(segment) => <Token>{segment.text}</Token>}
				</TokenField>
				<Button
					aria-label="Show suggestions"
					className="absolute end-1 top-1 flex size-8 items-center justify-center rounded-(--radius-ui) text-muted-foreground outline-hidden data-hovered:bg-(--overlay-light)"
				>
					<span aria-hidden="true" className="iconify ph--caret-up-down" />
				</Button>
			</div>
			<PopoverContent
				placement="bottom start"
				className="menu-surface min-w-(--trigger-width) p-0"
			>
				<ListBox
					items={people}
					className="grid max-h-64 grid-cols-[auto_1fr] gap-y-0.5 overflow-y-auto p-1 outline-hidden"
				>
					{(p) => (
						<DropdownItem
							id={p.id}
							indicator="checkbox"
							indicatorPosition="start"
						>
							{p.name}
						</DropdownItem>
					)}
				</ListBox>
			</PopoverContent>
		</ComboBox>
	);
};
