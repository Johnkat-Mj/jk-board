import { Button } from "@/components/jk/button";

export const ButtonSizes = () => {
	return (
		<div className="flex flex-wrap items-center gap-2">
			<Button size="xs">Extra small</Button>
			<Button size="sm">Small</Button>
			<Button>Default</Button>
			<Button size="lg">Large</Button>
			<Button size="icon" aria-label="Add">
				<span aria-hidden="true" className="iconify ph--plus" />
			</Button>
		</div>
	);
};
