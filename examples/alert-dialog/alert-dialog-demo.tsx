"use client";

import { AlertDialog, AlertDialogContent } from "@/components/jk/alert-dialog";
import { Button } from "@/components/jk/button";

export const AlertDialogDemo = () => {
	return (
		<AlertDialog>
			<Button variant="outline">Delete project</Button>
			<AlertDialogContent
				title="Delete this project?"
				description="This permanently removes the project and its files. This action cannot be undone."
				actionLabel="Delete"
				variant="destructive"
			/>
		</AlertDialog>
	);
};
