import { Text } from "@/components/jk/text";

export const TextColors = () => {
	return (
		<div className="space-y-2">
			<Text className="text-muted-foreground">
				Muted text for secondary information
			</Text>
			<Text className="text-foreground">Body text for main content</Text>
			<Text className="text-title-foreground">
				Title text for headings context
			</Text>
			<Text className="text-xs text-muted-foreground" elementType="span">
				Caption text in gray
			</Text>
			<Text className="text-primary">Primary colored text</Text>
			<Text className="text-secondary">Secondary colored text</Text>
			<Text className="text-warning-text">Warning colored text</Text>
			<Text className="text-destructive-text">Destructive colored text</Text>
		</div>
	);
};
