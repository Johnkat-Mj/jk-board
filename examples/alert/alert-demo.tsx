import { Alert, AlertDescription, AlertTitle } from "@/components/jk/alert";

export const AlertDemo = () => (
	<div className="flex w-full flex-col gap-4">
		<Alert>
			<span aria-hidden="true" className="iconify ph--info" />
			<AlertTitle>Heads up</AlertTitle>
			<AlertDescription>
				You can add components to your app using the CLI.
			</AlertDescription>
		</Alert>
		<Alert variant="success">
			<span aria-hidden="true" className="iconify ph--check-circle" />
			<AlertTitle>Changes saved</AlertTitle>
			<AlertDescription>Your profile is up to date.</AlertDescription>
		</Alert>
		<Alert variant="destructive">
			<span aria-hidden="true" className="iconify ph--warning-circle" />
			<AlertTitle>Payment failed</AlertTitle>
			<AlertDescription>Update your card to keep access.</AlertDescription>
		</Alert>
	</div>
);
