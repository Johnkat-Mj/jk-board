"use client";

import { TagField } from "@/components/jk/tag-field";

export const TagFieldStates = () => {
	return (
		<div className="grid w-full max-w-2xl gap-6 sm:grid-cols-2">
			<TagField label="Small" size="sm" defaultValue={["alpha", "beta"]} />
			<TagField label="Disabled" defaultValue={["design", "api"]} isDisabled />
			<TagField
				label="Reviewers"
				defaultValue={["amina", "jonas", "sarah"]}
				maxTags={3}
			/>
			<TagField
				label="Keywords"
				defaultValue={["seo"]}
				isInvalid
				errorMessage="Add at least two keywords."
			/>
		</div>
	);
};
