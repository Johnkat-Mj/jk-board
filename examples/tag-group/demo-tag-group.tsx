"use client";

import { useListData } from "react-aria-components";
import { Label } from "@/components/jk/input";
import { Tag, TagDot, TagGroup, TagList } from "@/components/jk/tag-group";

export const DemoTagGroup = () => {
	const list = useListData({
		initialItems: [
			{ id: "design", name: "Design" },
			{ id: "frontend", name: "Frontend" },
			{ id: "api", name: "API" },
			{ id: "urgent", name: "Urgent", dot: "text-destructive" },
		],
	});

	return (
		<TagGroup
			className="w-full max-w-sm"
			onRemove={(keys) => list.remove(...keys)}
		>
			<Label>Labels</Label>
			<TagList items={list.items}>
				{(item) => (
					<Tag textValue={item.name}>
						{item.dot && <TagDot className={item.dot} />}
						{item.name}
					</Tag>
				)}
			</TagList>
		</TagGroup>
	);
};
