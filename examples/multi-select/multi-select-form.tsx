"use client";

import { useState } from "react";
import { Form } from "react-aria-components";
import { Button } from "@/components/jk/button";
import { Description, FieldError, Label } from "@/components/jk/input";
import {
	MultiSelect,
	MultiSelectContent,
	MultiSelectItem,
} from "@/components/jk/multi-select";

const skills = [
	{ id: "react", name: "React" },
	{ id: "typescript", name: "TypeScript" },
	{ id: "node", name: "Node.js" },
	{ id: "postgres", name: "PostgreSQL" },
	{ id: "figma", name: "Figma" },
	{ id: "aws", name: "AWS" },
	{ id: "go", name: "Go" },
];

/**
 * Dans un formulaire : `name` envoie chaque cle, `isRequired` et `validate`
 * bloquent l'envoi, `FieldError` affiche le message sous le champ.
 */
export const MultiSelectForm = () => {
	const [submitted, setSubmitted] = useState<string[] | null>(null);

	return (
		<Form
			className="flex w-full max-w-sm flex-col gap-4"
			onSubmit={(e) => {
				e.preventDefault();
				const data = new FormData(e.currentTarget);
				setSubmitted(data.getAll("skills").map(String));
			}}
		>
			<MultiSelect
				name="skills"
				className="w-full"
				isRequired
				validate={(value) =>
					Array.isArray(value) && value.length > 3
						? "Pick three skills at most."
						: null
				}
				placeholder="Select skills"
				searchPlaceholder="Search skills"
			>
				<Label>Core skills</Label>
				<Description>
					Up to three. They show on your public profile.
				</Description>
				<MultiSelectContent items={skills}>
					{(item) => (
						<MultiSelectItem id={item.id}>{item.name}</MultiSelectItem>
					)}
				</MultiSelectContent>
				<FieldError />
			</MultiSelect>
			<div className="flex items-center gap-3">
				<Button type="submit">Save profile</Button>
				{submitted && (
					<span className="text-muted-foreground text-sm">
						Saved: {submitted.join(", ")}
					</span>
				)}
			</div>
		</Form>
	);
};
