import { Badge } from "@/components/jk/badge";

export const BadgeOutline = () => {
	return (
		<div className="flex flex-wrap gap-4">
			<Badge variant="outline">Badge Gray</Badge>
			<Badge variant="outline">Badge Neutral</Badge>
			<Badge className="border-primary/45 text-primary" variant="outline">
				Badge Primary
			</Badge>
			<Badge className="border-secondary/45 text-secondary" variant="outline">
				Badge Secondary
			</Badge>
			<Badge className="border-warning/45 text-warning-text" variant="outline">
				Badge Warning
			</Badge>
			<Badge
				className="border-destructive/45 text-destructive-text"
				variant="outline"
			>
				Badge destructive
			</Badge>
			<Badge className="border-info/45 text-info-text" variant="outline">
				Badge Info
			</Badge>
			<Badge className="border-success/45 text-success-text" variant="outline">
				Badge Success
			</Badge>
		</div>
	);
};
