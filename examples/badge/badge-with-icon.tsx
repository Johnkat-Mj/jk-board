import { Badge } from "@/components/jk/badge";

export const BadgeWithIcon = () => {
	return (
		<div className="flex flex-wrap gap-4">
			<Badge variant="success" className="flex items-center gap-x-1">
				12%
				<span aria-hidden="true" className="flex iconify ph--trend-up" />
			</Badge>
			<Badge
				variant="outline"
				className="border-transparent bg-destructive/10 text-destructive-text flex items-center gap-x-1"
			>
				50%
				<span aria-hidden="true" className="flex iconify ph--trend-down" />
			</Badge>
			<Badge variant="warning" className="flex items-centerr gap-x-1">
				You&apos;re reaching out your limit
				<span aria-hidden="true" className="flex iconify ph--warning" />
			</Badge>
		</div>
	);
};
