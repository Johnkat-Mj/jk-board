import { Button } from "@/components/jk/button";
import { Tooltip, TooltipContent } from "@/components/jk/tooltip";

export const TooltipDemo = () => {
	return (
		<Tooltip delay={200}>
			<Button variant="outline">Hover or focus me</Button>
			<TooltipContent>Saved automatically</TooltipContent>
		</Tooltip>
	);
};
