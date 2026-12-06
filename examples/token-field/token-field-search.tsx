"use client";

import { useRef, useState } from "react";
import {
	Autocomplete,
	Collection,
	Header,
	MenuSection,
	Menu as RACMenu,
} from "react-aria-components";
import { MenuItem, menuContentStyles } from "@/components/jk/menu";
import { PopoverContent } from "@/components/jk/popover";
import {
	Token,
	TokenField,
	TokenFieldValue,
} from "@/components/jk/token-field";

const people = [
	"alex.miller",
	"sarah.jones",
	"david.kim",
	"emma.watson",
	"oliver.liu",
	"ella.green",
];

/**
 * Recherche structuree, comme dans une messagerie : le texte tape propose
 * des filtres (From, To, Subject) qui deviennent des jetons. Un seul « From ».
 */
export const TokenFieldSearch = () => {
	const inputRef = useRef<HTMLDivElement>(null);
	const [value, setValue] = useState(
		new TokenFieldValue([{ type: "token", text: "From: sarah.jones" }]),
	);

	const current = value.segments[value.caretPosition.index];
	const text = current?.type === "text" ? current.text.trim() : "";
	const hasFrom = value.segments.some(
		(s) => s.type === "token" && s.text.startsWith("From: "),
	);
	const matches = text
		? people.filter((p) => p.includes(text.toLowerCase())).slice(0, 4)
		: [];

	const sections: { name: string; items: string[] }[] = [];
	if (text) {
		if (matches.length && !hasFrom)
			sections.push({ name: "From", items: matches });
		if (matches.length) sections.push({ name: "To", items: matches });
		sections.push({ name: "Subject", items: [text] });
	}

	return (
		<Autocomplete>
			<TokenField
				role="searchbox"
				label="Search mail"
				value={value}
				onChange={setValue}
				inputRef={inputRef}
				placeholder="Search…"
				className="max-w-lg"
			>
				{(segment) => {
					const [key, ...rest] = segment.text.split(": ");
					return (
						<Token shape="square">
							<span className="text-muted-foreground">{key}:</span>
							{rest.join(": ")}
						</Token>
					);
				}}
			</TokenField>
			<PopoverContent
				triggerRef={inputRef}
				isOpen={sections.length > 0}
				isNonModal
				placement="bottom start"
				trigger="MenuTrigger"
				className="menu-surface w-(--trigger-width)"
			>
				<RACMenu
					items={sections}
					className={menuContentStyles({ className: "p-0" })}
				>
					{(section) => (
						<MenuSection
							id={section.name}
							className="col-span-full grid grid-cols-[auto_1fr]"
						>
							<Header className="col-span-full px-(--menu-label-px) py-1.5 text-xs font-medium text-muted-foreground">
								{section.name}
							</Header>
							<Collection
								items={section.items.map((i) => ({
									id: `${section.name}-${i}`,
									label: i,
								}))}
							>
								{(item) => (
									<MenuItem
										id={item.id}
										textValue={item.label}
										onAction={() =>
											setValue((v) =>
												v.replaceRangeWithSegments(
													{ index: v.caretPosition.index, offset: 0 },
													v.caretPosition,
													[
														{
															type: "token",
															text: `${section.name}: ${item.label}`,
														},
													],
													false,
												),
											)
										}
									>
										{item.label}
									</MenuItem>
								)}
							</Collection>
						</MenuSection>
					)}
				</RACMenu>
			</PopoverContent>
		</Autocomplete>
	);
};
