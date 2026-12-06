import { Badge } from "@/components/jk/badge";

/** Statuts : les couleurs teintees de jk-board, avec un point. */
export const BadgeSoft = () => (
	<div className="flex flex-wrap gap-2">
		{(
			[
				["success", "Paid"],
				["warning", "Pending"],
				["info", "In review"],
				["destructive", "Failed"],
				["secondary", "Draft"],
			] as const
		).map(([variant, label]) => (
			<Badge key={label} variant={variant}>
				<span className="size-1.5 rounded-full bg-current" />
				{label}
			</Badge>
		))}
	</div>
);
