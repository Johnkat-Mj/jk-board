"use client";

import { Label } from "@/components/jk/input";
import { Tag, TagGroup, TagList } from "@/components/jk/tag-group";

/**
 * `selectionMode="single"` : un tag a la fois. Presser l'actif le
 * deselectionne, sauf avec `disallowEmptySelection`.
 */
export const TagGroupSingle = () => {
	return (
		<TagGroup
			selectionMode="single"
			defaultSelectedKeys={["team"]}
			disallowEmptySelection
			size="lg"
		>
			<Label>Plan</Label>
			<TagList>
				<Tag id="solo">Solo</Tag>
				<Tag id="team">Team</Tag>
				<Tag id="business">Business</Tag>
				<Tag id="enterprise">Enterprise</Tag>
			</TagList>
		</TagGroup>
	);
};
