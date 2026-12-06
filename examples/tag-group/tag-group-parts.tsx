"use client";

import { useListData } from "react-aria-components";
import { Icon } from "@/components/jk/icon";
import { Label } from "@/components/jk/input";
import {
	Tag,
	TagAvatar,
	TagCount,
	TagDot,
	TagGroup,
	TagList,
} from "@/components/jk/tag-group";

/**
 * Un tag prend une icone, un point (`TagDot`), un avatar (`TagAvatar`) ou un
 * compteur (`TagCount`), et chaque variante fonctionne supprimable ou
 * selectionnable.
 */
export const TagGroupParts = () => {
	const soft = useListData({
		initialItems: [
			{ id: "draft", name: "Draft" },
			{ id: "design-system", name: "design-system", icon: "ph--hash" },
			{ id: "live", name: "Live", dot: "text-success" },
		],
	});
	const solid = useListData({
		initialItems: [
			{ id: "new", name: "New" },
			{ id: "featured", name: "Featured", icon: "ph--star-fill" },
		],
	});

	return (
		<div className="flex flex-col gap-5">
			<TagGroup onRemove={(keys) => soft.remove(...keys)}>
				<Label>Soft, removable</Label>
				<TagList items={soft.items}>
					{(item) => (
						<Tag textValue={item.name}>
							{item.icon && <Icon name={item.icon} size="xs" />}
							{item.dot && <TagDot className={item.dot} />}
							{item.name}
						</Tag>
					)}
				</TagList>
			</TagGroup>
			<TagGroup
				variant="outline"
				selectionMode="multiple"
				defaultSelectedKeys={["amina"]}
			>
				<Label>Outline, pick several</Label>
				<TagList>
					<Tag id="amina" textValue="Amina">
						<TagAvatar className="bg-sky-600 text-white">AK</TagAvatar>
						Amina
					</Tag>
					<Tag id="issues" textValue="Issues">
						Issues <TagCount>12</TagCount>
					</Tag>
					<Tag id="docs" textValue="Docs">
						<Icon name="ph--book-open" size="xs" />
						Docs
					</Tag>
				</TagList>
			</TagGroup>
			<TagGroup variant="solid" onRemove={(keys) => solid.remove(...keys)}>
				<Label>Solid, removable</Label>
				<TagList items={solid.items}>
					{(item) => (
						<Tag textValue={item.name}>
							{item.icon && <Icon name={item.icon} size="xs" />}
							{item.name}
						</Tag>
					)}
				</TagList>
			</TagGroup>
			<TagGroup
				selectionMode="single"
				defaultSelectedKeys={["md"]}
				disallowEmptySelection
			>
				<Label>Sizes, pick one</Label>
				<TagList>
					<Tag id="sm" size="sm">
						Small
					</Tag>
					<Tag id="md">Medium</Tag>
					<Tag id="lg" size="lg">
						Large
					</Tag>
				</TagList>
			</TagGroup>
		</div>
	);
};
