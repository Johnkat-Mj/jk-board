import { Alert, AlertDescription, AlertTitle } from "@/components/jk/alert";

const alerts = [
	[
		"default",
		"ph--info",
		"Heads up",
		"You can add components to your app using the CLI.",
	],
	[
		"info",
		"ph--lightbulb",
		"New release",
		"Version 2 adds the date range picker.",
	],
	[
		"success",
		"ph--check-circle",
		"Payment received",
		"Your Pro license is active.",
	],
	[
		"warning",
		"ph--warning",
		"Almost full",
		"You have used 90% of your storage.",
	],
	[
		"destructive",
		"ph--x-circle",
		"Payment failed",
		"Update your card to keep access.",
	],
] as const;

export const AlertVariants = () => (
	<div className="flex w-full flex-col gap-3">
		{alerts.map(([variant, icon, title, text]) => (
			<Alert key={variant} variant={variant}>
				<span aria-hidden="true" className={`iconify ${icon}`} />
				<AlertTitle>{title}</AlertTitle>
				<AlertDescription>{text}</AlertDescription>
			</Alert>
		))}
	</div>
);
