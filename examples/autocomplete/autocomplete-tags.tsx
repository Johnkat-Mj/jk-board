"use client";

import { Autocomplete } from "@/components/jk/autocomplete";
import { SearchField, SearchInput } from "@/components/jk/search-field";
import { Tag, TagGroup, TagList } from "@/components/jk/tag-group";

const topics = [
	"React",
	"React Aria",
	"Tailwind CSS",
	"TypeScript",
	"Accessibility",
	"Design systems",
	"Animation",
	"Testing",
	"Performance",
	"Server components",
	"Forms",
	"Data viz",
];

/** L'Autocomplete filtre aussi un TagGroup : choisir ses centres d'interet. */
export const AutocompleteTags = () => {
	return (
		<div className="flex w-full max-w-md flex-col gap-3">
			<Autocomplete>
				<SearchField aria-label="Filter topics">
					<SearchInput placeholder="Filter topics" size="sm" />
				</SearchField>
				<TagGroup
					aria-label="Topics"
					selectionMode="multiple"
					defaultSelectedKeys={["React Aria", "Accessibility"]}
				>
					<TagList
						items={topics.map((t) => ({ id: t, name: t }))}
						renderEmptyState={() => (
							<span className="text-sm text-muted-foreground">No topic</span>
						)}
					>
						{(t) => <Tag id={t.id}>{t.name}</Tag>}
					</TagList>
				</TagGroup>
			</Autocomplete>
		</div>
	);
};
