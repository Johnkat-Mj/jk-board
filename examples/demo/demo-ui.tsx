import { Badge } from "@/components/jk/badge";

/** Les variantes du badge : celles de shadcn, puis les couleurs jk-board. */
export const DemoUI = () => (
	<div className="flex flex-wrap gap-2">
		<Badge>Default</Badge>
		<Badge variant="secondary">Secondary</Badge>
		<Badge variant="outline">Outline</Badge>
		<Badge variant="destructive">Destructive</Badge>
		<Badge variant="success">
			<span aria-hidden="true" className="iconify ph--trend-up" />
			12%
		</Badge>
		<Badge variant="warning">
			<span aria-hidden="true" className="iconify ph--warning" />
			Near the limit
		</Badge>
		<Badge variant="info">Info</Badge>
	</div>
);
