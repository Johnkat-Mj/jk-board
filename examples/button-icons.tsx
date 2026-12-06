import { Button } from "@/components/jk/button";

export const ButtonIcons = () => {
	return (
		<div className="flex flex-wrap items-center gap-2">
			<Button size="icon-xs">
				<span aria-hidden="true" className="flex iconify ph--atom" />
			</Button>
			<Button size="icon-sm">
				<span aria-hidden="true" className="flex iconify ph--atom" />
			</Button>
			<Button size="icon">
				<span aria-hidden="true" className="flex iconify ph--atom" />
			</Button>
			<Button size="icon-lg">
				<span aria-hidden="true" className="flex iconify ph--atom" />
			</Button>
			<Button size="icon-lg">
				<span aria-hidden="true" className="flex iconify ph--atom" />
			</Button>
		</div>
	);
};
