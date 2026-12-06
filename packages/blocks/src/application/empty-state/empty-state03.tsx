import { Button } from "@/components/jk/button";

export const EmptyState03 = () => {
	return (
		<div className="px-4 py-6 md:px-6 mx-auto max-w-5xl">
			<div className="w-full rounded-lg border border-border bg-card">
				<div className="flex items-center justify-between gap-4 px-4 py-3.5 border-b border-border">
					<div>
						<h2 className="text-foreground text-sm font-semibold">Projects</h2>
						<p className="text-muted-foreground text-xs mt-0.5">
							Create and manage your team&apos;s projects
						</p>
					</div>
				</div>

				<div className="flex w-full flex-col items-center text-center px-6 py-10">
					<div className="relative">
						<div className="size-14 border border-border bg-muted/60 text-foreground d-flex-place-center rounded-2xl">
							<span
								aria-hidden="true"
								className="size-6 iconify ph--folder-simple-plus"
							/>
						</div>
						<span className="absolute -bottom-1 -right-1 size-4 bg-title-foreground text-background rounded-full d-flex-place-center">
							<span aria-hidden="true" className="iconify ph--plus size-2.5" />
						</span>
					</div>
					<h2 className="text-foreground text-lg font-semibold mt-5">
						You don&apos;t have any projects yet
					</h2>
					<p className="text-muted-foreground text-sm mt-2 max-w-sm">
						Create your first project to start organizing tasks, files, and
						teammates in one place.
					</p>
					<div className="flex flex-wrap items-center justify-center gap-3 mt-7">
						<Button size="sm">
							<span
								aria-hidden="true"
								className="iconify ph--plus size-3.5 mr-1.5"
							/>
							New project
						</Button>
						<Button size="sm" variant="outline">
							<span
								aria-hidden="true"
								className="iconify ph--upload-simple size-3.5 mr-1.5"
							/>
							Import template
						</Button>
					</div>
					<p className="text-xs text-muted-foreground mt-6">
						Tip: you can also drag a folder or GitHub repo here.
					</p>
				</div>
			</div>
		</div>
	);
};
