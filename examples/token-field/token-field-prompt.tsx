"use client";

import { useState } from "react";
import { Button } from "@/components/jk/button";
import {
	Token,
	TokenField,
	TokenizingFieldValue,
} from "@/components/jk/token-field";

const CONTEXT = /(?<=[\s​]|^)[@#/][^\s​]+(?=[\s​])/g;
const kinds = {
	"@": { variant: "default", icon: "ph--file-text" },
	"#": { variant: "info", icon: "ph--hash" },
	"/": { variant: "warning", icon: "ph--lightning" },
} as const;

/**
 * Composition : un champ de prompt pour un assistant. @fichier, #canal et
 * /action deviennent des jetons types avec leur icone ; le bouton envoie la
 * valeur, puis le champ se vide.
 */
export const TokenFieldPrompt = () => {
	const empty = () => TokenizingFieldValue.tokenize("", CONTEXT);
	const [value, setValue] = useState(() =>
		TokenizingFieldValue.tokenize(
			"Using @roadmap.md and #product, /draft a launch email ",
			CONTEXT,
		),
	);
	const [sent, setSent] = useState<string[]>([]);

	return (
		<div className="flex w-full max-w-lg flex-col gap-3">
			{sent.length > 0 && (
				<ul className="flex flex-col gap-2">
					{sent.map((m, i) => (
						<li
							key={`${i}-${m}`}
							className="self-end rounded-(--radius-lg) bg-muted px-3 py-2 text-sm text-title-foreground"
						>
							{m}
						</li>
					))}
				</ul>
			)}
			<div className="rounded-(--radius-lg) border border-border bg-background p-2 focus-within:ring-3 focus-within:ring-ring/25">
				<TokenField
					aria-label="Prompt"
					allowsNewlines
					value={value}
					onChange={setValue}
					placeholder="Ask anything. @ for files, # for channels, / for actions"
					inputClassName="min-h-16 border-0 bg-transparent px-1 data-focused:ring-0"
				>
					{(segment) => {
						const kind = kinds[segment.text[0] as keyof typeof kinds];
						return (
							<Token variant={kind?.variant ?? "default"}>
								{kind && (
									<span
										aria-hidden="true"
										className={`iconify ${kind.icon} size-3`}
									/>
								)}
								{segment.text.slice(1)}
							</Token>
						);
					}}
				</TokenField>
				<div className="flex items-center justify-between px-1 pt-1">
					<span className="text-xs text-muted-foreground">
						{value.segments.filter((s) => s.type === "token").length} references
					</span>
					<Button
						size="icon-sm"
						aria-label="Send"
						isDisabled={value.toString().trim().length === 0}
						onPress={() => {
							setSent((s) => [...s, value.toString().trim()]);
							setValue(empty());
						}}
					>
						<span aria-hidden="true" className="iconify ph--arrow-up-bold" />
					</Button>
				</div>
			</div>
		</div>
	);
};
