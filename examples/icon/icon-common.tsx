import { Icon } from "@/components/jk/icon";

export const IconCommon = () => {
	return (
		<div className="flex flex-wrap items-center gap-2">
			<Icon name="ph--house" />
			<Icon className="text-primary" name="ph--user" />
			<Icon className="text-success-text" name="ph--check-circle" />
			<Icon className="text-warning-text" name="ph--warning" />
			<Icon className="text-destructive-text" name="ph--x-circle" />
			<Icon className="text-secondary" name="ph--info" />
			<Icon className="text-muted-foreground" name="ph--question" />
		</div>
	);
};
