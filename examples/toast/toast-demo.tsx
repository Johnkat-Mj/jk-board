"use client";

import { Button } from "@/components/jk/button";
import { Toaster, toast } from "@/components/jk/toast";

export const ToastDemo = () => {
	return (
		<>
			<Toaster />
			<div className="flex flex-wrap gap-2">
				<Button
					variant="outline"
					onPress={() => toast({ title: "Changes saved" })}
				>
					Default
				</Button>
				<Button
					variant="outline"
					onPress={() =>
						toast({
							title: "Project published",
							description: "Everyone on the team has been notified.",
							variant: "success",
						})
					}
				>
					Success
				</Button>
				<Button
					variant="outline"
					onPress={() =>
						toast(
							{
								title: "Upload failed",
								description: "The file is larger than 10 MB.",
								variant: "destructive",
							},
							{ timeout: 8000 },
						)
					}
				>
					Destructive
				</Button>
			</div>
		</>
	);
};
