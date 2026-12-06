"use client";

import { TagField } from "@/components/jk/tag-field";

const stack = [
	"React",
	"React Aria",
	"React Router",
	"TanStack Query",
	"TanStack Start",
	"Tailwind CSS",
	"TypeScript",
	"Vite",
	"Vitest",
	"Zod",
];

/**
 * `suggestions` ouvre une liste pendant la saisie : fleches pour choisir,
 * Entree pour ajouter. La valeur tapee reste possible, sauf avec
 * `allowsCustomValue={false}`.
 */
export const TagFieldSuggestions = () => {
	return (
		<div className="flex w-full max-w-sm flex-col gap-6">
			<TagField
				label="Stack"
				defaultValue={["TypeScript"]}
				suggestions={stack}
				placeholder="Add a technology"
			/>
			<TagField
				label="Team"
				suggestions={["Design", "Engineering", "Marketing", "Sales", "Support"]}
				allowsCustomValue={false}
				placeholder="Pick from the list"
				description="Only existing teams."
			/>
		</div>
	);
};
