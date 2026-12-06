import { Button } from "@/components/jk/button";

export const EmptyState05 = () => {
	return (
		<div className="flex min-h-96 flex-col items-center justify-center gap-2 px-6 py-16 text-center">
			<span className="flex size-11 items-center justify-center rounded-full bg-subtle text-title-foreground">
				<span aria-hidden="true" className="iconify ph--package text-lg"></span>
			</span>
			<h2 className="mt-1 text-sm font-semibold text-title-foreground">
				Inbox zero
			</h2>
			<p className="max-w-70 text-[13px] text-muted-foreground">
				Messages from leads and contacts land here, threaded by deal.
			</p>
			<Button size="xs" className="mt-2 h-8 gap-1.5 px-3 text-xs">
				<span aria-hidden="true" className="iconify ph--plus"></span>Compose
			</Button>
		</div>
	);
};
