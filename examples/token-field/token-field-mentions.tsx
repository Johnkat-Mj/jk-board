"use client";

import { useMemo, useRef, useState } from "react";
import { Autocomplete, Menu as RACMenu } from "react-aria-components";
import {
	MenuDescription,
	MenuIcon,
	MenuItem,
	MenuLabel,
	menuContentStyles,
} from "@/components/jk/menu";
import { PopoverContent } from "@/components/jk/popover";
import {
	Token,
	TokenField,
	TokenFieldValue,
	tokenFieldPositionToDOMRange,
} from "@/components/jk/token-field";

type Item = {
	id: string;
	kind: "user" | "command";
	label: string;
	hint?: string;
};

const users: Item[] = [
	"maya",
	"leo",
	"amara",
	"jon",
	"sofia",
	"kenji",
	"grace",
	"alan",
].map((u) => ({
	id: `@${u}`,
	kind: "user",
	label: u,
}));
const commands: Item[] = [
	{
		id: "/summarize",
		kind: "command",
		label: "summarize",
		hint: "Summarize the thread",
	},
	{
		id: "/translate",
		kind: "command",
		label: "translate",
		hint: "Translate to another language",
	},
	{
		id: "/todo",
		kind: "command",
		label: "todo",
		hint: "Turn into a todo item",
	},
	{ id: "/remind", kind: "command", label: "remind", hint: "Set a reminder" },
];

/**
 * Completions en ligne : taper @ ou / ouvre une liste ancree au caractere
 * tape (et non au champ). Fleches pour choisir, Entree pour inserer le
 * jeton ; le focus reste dans le champ.
 */
export const TokenFieldMentions = () => {
	const inputRef = useRef<HTMLDivElement>(null);
	const [value, setValue] = useState(
		new TokenFieldValue([
			{ type: "text", text: "Ask " },
			{ type: "token", text: "@maya" },
			{ type: "text", text: " to review, then " },
			{ type: "token", text: "/summarize" },
			{ type: "text", text: " " },
		]),
	);

	const [anchor, query] = useMemo(() => {
		const at = value.findText(
			value.caretPosition,
			TokenFieldValue.Direction.Backward,
			/(?<=^|\s)[@/]/,
		);
		return at == null
			? [null, null]
			: [at, value.slice(at, value.caretPosition).toString()];
	}, [value]);

	const items =
		query == null
			? []
			: (query.startsWith("/") ? commands : users).filter((i) =>
					i.label.toLowerCase().includes(query.slice(1).toLowerCase()),
				);

	return (
		<Autocomplete>
			<TokenField
				label="Message"
				allowsNewlines
				value={value}
				onChange={setValue}
				inputRef={inputRef}
				className="max-w-lg"
				description="Type @ to mention someone, / for a command."
			>
				{(segment) => (
					<Token variant={segment.text.startsWith("/") ? "info" : "default"}>
						{segment.text}
					</Token>
				)}
			</TokenField>
			<PopoverContent
				triggerRef={inputRef}
				isOpen={anchor != null && items.length > 0}
				isNonModal
				placement="bottom start"
				trigger="MenuTrigger"
				className="menu-surface w-64"
				getTargetRect={(target) =>
					// biome-ignore lint/style/noNonNullAssertion: la liste n'est ouverte que si anchor existe.
					tokenFieldPositionToDOMRange(target, anchor!).getBoundingClientRect()
				}
			>
				<RACMenu
					items={items}
					dependencies={[anchor]}
					className={menuContentStyles({ className: "p-0" })}
				>
					{(item) => (
						<MenuItem
							id={item.id}
							textValue={item.label}
							onAction={() =>
								setValue((v) =>
									v.replaceRangeWithSegments(
										// biome-ignore lint/style/noNonNullAssertion: idem.
										anchor!,
										v.caretPosition,
										[
											{ type: "token", text: item.id },
											{ type: "text", text: " " },
										],
										false,
									),
								)
							}
						>
							<MenuIcon aria-hidden="true">
								<span
									className={`iconify ${item.kind === "user" ? "ph--at" : "ph--lightning"}`}
								/>
							</MenuIcon>
							<MenuLabel>{item.label}</MenuLabel>
							{item.hint && <MenuDescription>{item.hint}</MenuDescription>}
						</MenuItem>
					)}
				</RACMenu>
			</PopoverContent>
		</Autocomplete>
	);
};
