"use client";

import { Tag, TagGroup, TagList } from "@/components/jk/tag-group";

const topics = [
	{ id: "react", label: "React", count: 128 },
	{ id: "css", label: "CSS", count: 64 },
	{ id: "a11y", label: "Accessibility", count: 41 },
	{ id: "perf", label: "Performance", count: 23 },
	{ id: "testing", label: "Testing", count: 17 },
];

/** Avec `href`, chaque tag est un lien : Entree ou clic navigue. */
export const TagGroupLinks = () => {
	return (
		<TagGroup aria-label="Popular topics" size="lg">
			<TagList items={topics}>
				{(t) => (
					<Tag href={`#topic-${t.id}`} textValue={t.label}>
						<span
							aria-hidden="true"
							data-slot="icon"
							className="iconify ph--hash"
						/>
						{t.label}
						<span className="text-muted-foreground tabular-nums">
							{t.count}
						</span>
					</Tag>
				)}
			</TagList>
		</TagGroup>
	);
};
