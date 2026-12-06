import { Button } from "@/components/jk/button";

export const EmptyState02 = () => {
	return (
		<div className="px-4 py-6 md:px-6 mx-auto max-w-5xl">
			<div className="flex w-full flex-col items-center justify-center text-center rounded-lg border border-dashed border-border-strong/50 px-6 py-10">
				<div className="size-11 border border-border bg-muted/60 text-foreground d-flex-place-center rounded-full">
					<span aria-hidden="true" className="size-5 iconify ph--inbox" />
				</div>
				<h2 className="text-foreground text-base font-semibold mt-4">
					No messages yet
				</h2>
				<p className="text-muted-foreground text-sm mt-1.5 max-w-sm">
					Incoming messages will show up here, grouped by conversation. Try
					sending the first one.
				</p>
				<div className="flex justify-center mt-6">
					<Button size="sm">
						<span
							aria-hidden="true"
							className="iconify ph--envelope-simple size-3.5 mr-1.5"
						/>
						Compose message
					</Button>
				</div>
			</div>
		</div>
	);
};
