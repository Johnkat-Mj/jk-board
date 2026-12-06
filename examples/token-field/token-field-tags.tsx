"use client";

import { useState } from "react";
import { TagFieldValue, Token, TokenField } from "@/components/jk/token-field";

/**
 * Un champ de tags : virgule, espace ou Entree ferme le tag. La valeur
 * expose la liste propre des tags.
 */
export const TokenFieldTags = () => {
	const [value, setValue] = useState(
		new TagFieldValue([
			{ type: "token", text: "design" },
			{ type: "token", text: "accessibility" },
			{ type: "token", text: "react-aria" },
		]),
	);

	return (
		<div className="flex w-full max-w-md flex-col gap-2">
			<TokenField
				label="Topics"
				allowsNewlines
				value={value}
				onChange={setValue}
				placeholder="Add a topic…"
				description="Separate topics with a comma or a space."
			>
				{(segment) => (
					<Token shape="square" variant="outline">
						<span aria-hidden="true" className="text-muted-foreground">
							#
						</span>
						{segment.text}
					</Token>
				)}
			</TokenField>
			<p className="text-xs text-muted-foreground tabular-nums">
				{value.tags.length} topics
			</p>
		</div>
	);
};
