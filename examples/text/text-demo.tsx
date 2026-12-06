import { Text } from "@/components/jk/text";

export const TextDemo = () => {
	return (
		<div className="space-y-2">
			<Text>Default muted text</Text>
			<Text className="text-foreground">Body text for paragraphs</Text>
			<Text className="text-title-foreground">Title text for emphasis</Text>
		</div>
	);
};
