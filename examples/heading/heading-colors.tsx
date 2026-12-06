import { Heading } from "@/components/jk/heading";

export const HeadingColors = () => {
	return (
		<div className="space-y-4">
			<Heading className="text-title-foreground" level={3}>
				Title (default)
			</Heading>
			<Heading className="text-foreground" level={3}>
				Body
			</Heading>
			<Heading className="text-muted-foreground" level={3}>
				Muted
			</Heading>
			<Heading className="text-primary" level={3}>
				Primary
			</Heading>
			<Heading className="text-secondary" level={3}>
				Secondary
			</Heading>
			<Heading className="text-destructive-text" level={3}>
				Destructive
			</Heading>
			<Heading className="text-warning-text" level={3}>
				Warning
			</Heading>
		</div>
	);
};
