"use client";

import { useState } from "react";
import { Button } from "@/components/jk/button";
import { TagField } from "@/components/jk/tag-field";

/** `value` et `onChange` : un tableau de chaines, tenu par le parent. */
export const TagFieldControlled = () => {
	const [tags, setTags] = useState(["billing", "urgent"]);

	return (
		<div className="flex w-full max-w-sm flex-col gap-3">
			<TagField
				label="Ticket labels"
				value={tags}
				onChange={setTags}
				placeholder="Add a label"
			/>
			<div className="flex items-center justify-between text-muted-foreground text-sm">
				<code className="text-xs">{JSON.stringify(tags)}</code>
				<Button
					variant="link"
					size="xs"
					onPress={() => setTags([])}
					isDisabled={tags.length === 0}
				>
					Clear
				</Button>
			</div>
		</div>
	);
};
