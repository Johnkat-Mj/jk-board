"use client";

import { Badge } from "@/components/jk/badge";
import { Link } from "@/components/jk/link";
import { Meter } from "@/components/jk/meter";
import {
	PreviewContent,
	PreviewTrigger,
} from "@/components/jk/preview-trigger";

const issues = [
	{
		id: 482,
		title: "Add PreviewTrigger to the registry",
		status: "Open",
		done: 3,
		total: 5,
	},
	{
		id: 471,
		title: "Tree: drag pages into folders",
		status: "Merged",
		done: 4,
		total: 4,
	},
	{
		id: 455,
		title: "Color picker presets",
		status: "Draft",
		done: 1,
		total: 6,
	},
];

const statusVariant = {
	Open: "success",
	Merged: "info",
	Draft: "secondary",
} as const;

/** Composition : des references de tickets avec un apercu riche (statut, avancement). */
export const PreviewTriggerIssue = () => {
	return (
		<ul className="flex flex-col gap-2 text-sm">
			{issues.map((issue) => (
				<li key={issue.id} className="flex items-center gap-2">
					<span
						aria-hidden="true"
						className="iconify ph--git-pull-request text-muted-foreground"
					/>
					<PreviewTrigger delay={400}>
						<Link href="#" className="font-mono text-primary">
							#{issue.id}
						</Link>
						<PreviewContent placement="right">
							<div className="flex items-start justify-between gap-3">
								<p className="font-medium text-title-foreground">
									{issue.title}
								</p>
								<Badge
									variant={
										statusVariant[issue.status as keyof typeof statusVariant]
									}
								>
									{issue.status}
								</Badge>
							</div>
							<Meter
								className="mt-3"
								label="Checks"
								value={issue.done}
								maxValue={issue.total}
								formatOptions={{ style: "decimal" }}
								valueLabel={`${issue.done} of ${issue.total}`}
								highIsGood
								size="sm"
							/>
						</PreviewContent>
					</PreviewTrigger>
					<span className="truncate text-muted-foreground">{issue.title}</span>
				</li>
			))}
		</ul>
	);
};
