"use client";

import {
	Token,
	TokenField,
	TokenizingFieldValue,
} from "@/components/jk/token-field";

const HASHTAGS_AND_MENTIONS = /(?<=[\s​]|^)[#@][^\s​]+(?=[\s​])/g;

/**
 * Les #hashtags et @mentions deviennent des jetons a la saisie (apres
 * l'espace qui les termine). Retour arriere efface un jeton entier.
 */
export const TokenFieldDemo = () => {
	return (
		<TokenField
			label="Post"
			allowsNewlines
			className="max-w-lg"
			defaultValue={TokenizingFieldValue.tokenize(
				"Shipping the new #design-system today with @maya and @leo — feedback welcome #react ",
				HASHTAGS_AND_MENTIONS,
			)}
			description="Type # or @ followed by a word, then a space."
		>
			{(segment) => (
				<Token variant={segment.text.startsWith("#") ? "info" : "default"}>
					{segment.text}
				</Token>
			)}
		</TokenField>
	);
};
