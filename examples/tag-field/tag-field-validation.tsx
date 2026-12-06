"use client";

import { TagField } from "@/components/jk/tag-field";

/**
 * `type="email"` (ou `url`, ou un `pattern`) verifie chaque tag a l'ajout.
 * Un tag refuse passe au rouge et le message sous le champ le nomme.
 */
export const TagFieldValidation = () => {
	return (
		<TagField
			label="Invite by email"
			type="email"
			maxTags={5}
			placeholder="name@company.com"
			defaultValue={["amina@northlight.dev", "jonas@", "sarah@northlight.dev"]}
			className="max-w-sm"
		/>
	);
};
