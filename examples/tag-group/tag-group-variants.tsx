"use client";

import { Tag, TagGroup, TagList } from "@/components/jk/tag-group";

const colors = [
	"neutral",
	"info",
	"success",
	"warning",
	"destructive",
] as const;
const variants = ["outline", "soft", "solid"] as const;

/** Trois variantes, cinq couleurs, trois tailles. */
export const TagGroupVariants = () => {
	return (
		<div className="flex flex-col gap-4">
			{variants.map((variant) => (
				<TagGroup
					key={variant}
					aria-label={`${variant} tags`}
					variant={variant}
				>
					<TagList>
						{colors.map((color) => (
							<Tag key={color} id={color} color={color} className="capitalize">
								{color}
							</Tag>
						))}
					</TagList>
				</TagGroup>
			))}
			<TagGroup aria-label="Sizes" variant="soft">
				<TagList>
					<Tag id="sm" size="sm">
						Small
					</Tag>
					<Tag id="md" size="md">
						Medium
					</Tag>
					<Tag id="lg" size="lg">
						Large
					</Tag>
				</TagList>
			</TagGroup>
		</div>
	);
};
