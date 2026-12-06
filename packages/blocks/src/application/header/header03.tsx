import { Breadcrumbs, BreadcrumbsItem } from "@/components/jk/breadcrumbs";
import { Button } from "@/components/jk/button";

export const Header03 = () => {
	return (
		<header className="h-14 bg-background border-b border-border flex items-center justify-between px-6 sticky top-0 z-10">
			<div className="flex items-center gap-4">
				<div className="flex md:hidden border-r border-border pr-2">
					<Button variant="secondary" size="icon-sm" className="">
						<span aria-hidden="true" className="iconify ph--door-open" />
					</Button>
				</div>
				<Breadcrumbs className="text-xs sm:text-sm text-muted-foreground">
					<BreadcrumbsItem href="#">Core</BreadcrumbsItem>
					<BreadcrumbsItem>Dashboard</BreadcrumbsItem>
				</Breadcrumbs>
			</div>
			<div className="flex items-center gap-1">
				<div className="h-6 w-px bg-border mx-2 hidden sm:block" />
				<Button variant="ghost" size="icon-sm">
					<span aria-hidden="true" className="iconify ph--magnifying-glass" />
				</Button>
				<Button variant="ghost" size="icon-sm">
					<span aria-hidden="true" className="iconify ph--mailbox" />
				</Button>
			</div>
		</header>
	);
};
