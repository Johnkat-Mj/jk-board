"use client";

import { Tag, TagGroup, TagList } from "@/components/jk/tag-group";

const statuses = [
	{ id: "live", label: "Live", color: "success", icon: "ph--circle-fill" },
	{ id: "review", label: "In review", color: "info", icon: "ph--eye" },
	{
		id: "blocked",
		label: "Blocked",
		color: "destructive",
		icon: "ph--prohibit",
	},
	{ id: "stale", label: "Stale", color: "warning", icon: "ph--clock" },
	{ id: "archived", label: "Archived", color: "neutral", icon: "ph--archive" },
] as const;

/** Statuts : variante soft, couleur et icone ; un tag desactive est saute au clavier. */
export const TagGroupStatus = () => {
	return (
		<TagGroup aria-label="Statuses" variant="soft" disabledKeys={["archived"]}>
			<TagList items={statuses}>
				{(s) => (
					<Tag color={s.color} textValue={s.label}>
						<span
							aria-hidden="true"
							data-slot="icon"
							className={`iconify ${s.icon}`}
						/>
						{s.label}
					</Tag>
				)}
			</TagList>
		</TagGroup>
	);
};
