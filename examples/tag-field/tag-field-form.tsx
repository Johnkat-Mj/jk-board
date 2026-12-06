"use client";

import { useState } from "react";
import { Form } from "react-aria-components";
import { Button } from "@/components/jk/button";
import { TagField } from "@/components/jk/tag-field";

/**
 * Dans un formulaire : `name` ajoute un champ cache par tag, `isRequired`
 * bloque l'envoi tant que la liste est vide. Entree n'envoie jamais le
 * formulaire : elle ajoute le tag.
 */
export const TagFieldForm = () => {
	const [sent, setSent] = useState<string[] | null>(null);

	return (
		<Form
			className="flex w-full max-w-sm flex-col gap-4"
			onSubmit={(e) => {
				e.preventDefault();
				setSent(new FormData(e.currentTarget).getAll("domains").map(String));
			}}
		>
			<TagField
				label="Allowed domains"
				name="domains"
				isRequired
				pattern={/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i}
				placeholder="acme.com"
				errorMessage="Add at least one domain."
				description="Members with these email domains join automatically."
			/>
			<div className="flex items-center gap-3">
				<Button type="submit">Save</Button>
				{sent && (
					<span className="text-muted-foreground text-sm">
						Saved: {sent.join(", ")}
					</span>
				)}
			</div>
		</Form>
	);
};
