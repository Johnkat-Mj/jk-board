"use client";

import { useListData } from "react-aria-components";
import { Button } from "@/components/jk/button";
import { Description, Label } from "@/components/jk/input";
import { Tag, TagGroup, TagList } from "@/components/jk/tag-group";

const initial = [
	"React",
	"TypeScript",
	"Tailwind CSS",
	"React Aria",
	"Figma",
	"Accessibility",
].map((name) => ({
	id: name,
	name,
}));

/**
 * Tags supprimables (`onRemove`) : le bouton x, ou Retour arriere / Suppr au
 * clavier. Un bouton vide tout, et l'etat vide propose de restaurer.
 */
export const TagGroupRemovable = () => {
	const list = useListData({ initialItems: initial });

	return (
		<div className="flex w-full max-w-md flex-col gap-2">
			<TagGroup onRemove={(keys) => list.remove(...keys)} variant="soft">
				<div className="flex items-center justify-between">
					<Label>Skills</Label>
					{list.items.length > 0 && (
						<Button
							size="xs"
							variant="ghost"
							onPress={() => list.remove(...list.items.map((i) => i.id))}
						>
							Clear all
						</Button>
					)}
				</div>
				<TagList
					items={list.items}
					renderEmptyState={() => (
						<span className="flex items-center gap-2">
							No skills.
							<Button
								size="xs"
								variant="link"
								className="h-auto px-0"
								onPress={() => list.append(...initial)}
							>
								Restore
							</Button>
						</span>
					)}
				>
					{(item) => <Tag>{item.name}</Tag>}
				</TagList>
				<Description>Shown on your public profile.</Description>
			</TagGroup>
		</div>
	);
};
