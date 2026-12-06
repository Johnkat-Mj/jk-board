import { Badge } from "@/components/jk/badge";

export const BadgeDemo = () => {
	return (
		<div className="flex items-center gap-3 justify-center flex-wrap">
			<Badge variant="secondary">Badge</Badge>
			<Badge
				className="border-transparent bg-primary/10 text-primary"
				variant="outline"
			>
				Badge
			</Badge>
			<Badge className="border-warning/45 text-warning-text" variant="outline">
				Badge
			</Badge>
			<Badge variant="destructive">Badge</Badge>
			<Badge>Badge</Badge>
		</div>
	);
};
