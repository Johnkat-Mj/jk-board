import { Badge } from "@/components/jk/badge";
import { Button } from "@/components/jk/button";
import { Link } from "@/components/jk/link";

export const EmptyState04 = () => {
	return (
		<div className="px-4 py-6 md:px-6 mx-auto max-w-3xl">
			<div className="w-full flex flex-col items-center text-center">
				<Badge variant="secondary" className="gap-1">
					<span aria-hidden="true" className="iconify ph--lightbulb size-3" />
					Getting started
				</Badge>

				<div className="relative mt-8">
					<div className="size-24 border border-border bg-muted/60 text-foreground d-flex-place-center rounded-3xl">
						<span
							aria-hidden="true"
							className="size-10 iconify ph--chart-bar text-muted-foreground"
						/>
					</div>
					<span className="absolute -top-2 -right-3 size-8 border border-border bg-muted/60 text-foreground d-flex-place-center rounded-full border-4 border-background">
						<span
							aria-hidden="true"
							className="iconify ph--sparkle size-4 text-muted-foreground"
						/>
					</span>
					<span className="absolute -bottom-2 -left-3 size-8 border border-border bg-muted/60 text-foreground d-flex-place-center rounded-full border-4 border-background">
						<span
							aria-hidden="true"
							className="iconify ph--trend-up size-4 text-muted-foreground"
						/>
					</span>
				</div>

				<h2 className="text-foreground text-xl font-semibold tracking-tight mt-7">
					Visualize your first report
				</h2>
				<p className="text-muted-foreground text-sm mt-2.5 max-w-md leading-relaxed">
					Connect a data source and jk-board will turn it into interactive
					charts, KPIs, and tables you can share with your team.
				</p>

				<div className="flex flex-wrap items-center justify-center gap-3 mt-8">
					<Button className="justify-center">
						<span
							aria-hidden="true"
							className="iconify ph--plus size-4 mr-1.5"
						/>
						Connect data source
					</Button>
					<Button variant="outline" className="justify-center">
						<span
							aria-hidden="true"
							className="iconify ph--file-dashed size-4 mr-1.5"
						/>
						Browse templates
					</Button>
				</div>

				<p className="text-sm text-muted-foreground mt-6">
					Not sure where to start?
					<Link href="#" className="font-medium text-primary ml-1">
						Read the docs
					</Link>
				</p>
			</div>
		</div>
	);
};
