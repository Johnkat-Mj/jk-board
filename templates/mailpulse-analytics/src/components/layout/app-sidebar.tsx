import { SidebarBase, SidebarOverlayElement } from "#/components/jk/sidebar";
import { type NavItem, navGroups } from "#/data/analytics";
import { BrandLogo } from "./brand-logo";

function SidebarNavItem({ item }: { item: NavItem }) {
	return (
		<li>
			<a
				href={item.href}
				aria-current={item.current ? "page" : undefined}
				className="flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-(--overlay-light) hover:text-title-foreground aria-[current=page]:bg-(--overlay-light) aria-[current=page]:text-title-foreground aria-[current=page]:ring-1 aria-[current=page]:ring-border-strong"
			>
				<span
					aria-hidden="true"
					className={`iconify size-3.5 shrink-0 text-title-foreground ${item.icon}`}
				/>
				<span className="flex-1 truncate">{item.label}</span>
				{item.badge && (
					<span className="shrink-0 rounded-md bg-card px-1 text-sm font-normal tabular-nums text-subtitle-foreground shadow-xs ring-1 ring-border">
						{item.badge}
					</span>
				)}
			</a>
		</li>
	);
}

export function AppSidebar() {
	return (
		<>
			<SidebarOverlayElement className="invisible opacity-0 transition-all duration-200 ease-linear fx-open:visible fx-open:opacity-100 md:hidden" />

			<SidebarBase className="fixed inset-y-0 left-0 z-50 flex w-11/12 max-w-56 -translate-x-full flex-col bg-surface-background transition-transform duration-200 ease-linear fx-open:translate-x-0 md:w-56 md:translate-x-0 md:transition-none">
				<div className="flex h-16 shrink-0 items-center px-5">
					<BrandLogo />
				</div>

				<nav
					aria-label="Main"
					className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6"
				>
					{navGroups.map((group, index) => (
						<section
							key={group.title}
							aria-labelledby={`nav-${index}`}
							className={
								index > 0 ? "border-t border-border-strong/60 pt-4" : ""
							}
						>
							<h2
								id={`nav-${index}`}
								className="px-2.5 pb-1.5 text-sm font-medium text-muted-foreground/70 uppercase"
							>
								{group.title}
							</h2>
							<ul className="flex flex-col gap-0.5">
								{group.items.map((item) => (
									<SidebarNavItem key={item.label} item={item} />
								))}
							</ul>
						</section>
					))}
				</nav>
			</SidebarBase>
		</>
	);
}
