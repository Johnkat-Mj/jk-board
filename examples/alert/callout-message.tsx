import { Button } from "@/components/jk/button";
import { Callout, CalloutDescription } from "@/components/jk/callout";

export const CalloutMessage = () => {
	return (
		<Callout type="note">
			<CalloutDescription>
				The data export you requested is ready!
			</CalloutDescription>
			<div>
				<Button variant="outline" size="sm" aria-label="View data in modal">
					View the Data
				</Button>
			</div>
		</Callout>
	);
};
