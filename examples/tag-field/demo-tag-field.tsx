"use client";

import { TagField } from "@/components/jk/tag-field";

export const DemoTagField = () => {
	return (
		<TagField
			label="Topics"
			defaultValue={["react", "react-aria", "tailwind"]}
			maxTags={5}
			placeholder="Add a topic"
			description="Enter or comma to add. Backspace removes the last one."
			className="max-w-sm"
		/>
	);
};
