import { SidebarBase, SidebarOverlayElement } from "#/components/jk/sidebar";
import { mainNav, type NavItem, spaces } from "#/data/crm";
import { cx } from "#/lib/utils";
import { WorkspaceSwitcher } from "./workspace-switcher";

function NavLink({ item }: { item: NavItem }) {
	return (
		<li>
			<a
				href={item.href}
				aria-current={item.current ? "page" : undefined}
				className={cx(
					"group/nav flex h-8 items-center gap-2.5 rounded-ui px-2.5 text-sm text-muted-foreground",
					"transition-[background-color,color] duration-150 ease-out",
					"hover:bg-(--overlay-light) hover:text-title-foreground",
					"ring ring-transparent",
					"aria-[current=page]:bg-card aria-[current=page]:ring-input dark:aria-[current=page]:ring-input/30 aria-[current=page]:text-title-foreground aria-[current=page]:shadow-xs",
				)}
			>
				<span
					aria-hidden="true"
					className={cx(
						"iconify size-4 shrink-0 group-aria-[current=page]/nav:text-primary",
						item.icon,
					)}
				/>
				<span className="flex-1 truncate">{item.label}</span>
				{item.badge && (
					<span className="min-w-5 rounded-ui bg-primary/10 px-1.5 text-center text-xs font-medium tabular-nums text-primary">
						{item.badge}
					</span>
				)}
			</a>
		</li>
	);
}

/** Sidebar posee sur le fond pierre, sans bordure : les cartes blanches font le contraste. */
export function AppSidebar() {
	return (
		<>
			<SidebarOverlayElement className="invisible opacity-0 transition-opacity duration-200 fx-open:visible fx-open:opacity-100 lg:hidden" />
			<SidebarBase className="fixed inset-y-0 left-0 z-50 flex w-64 -translate-x-full flex-col bg-surface-background transition-transform duration-300 ease-(--ease-drawer) fx-open:translate-x-0 lg:translate-x-0 lg:transition-none border-r border-gray-200 dark:border-gray-900">
				<div className="px-4 pt-4 pb-2">
					<WorkspaceSwitcher />
				</div>

				<nav
					aria-label="Main"
					className="flex flex-1 flex-col gap-7 overflow-y-auto px-4 py-4"
				>
					<ul className="flex flex-col gap-0.5">
						{mainNav.map((item) => (
							<NavLink key={item.label} item={item} />
						))}
					</ul>

					<section aria-labelledby="spaces-title">
						<h2
							id="spaces-title"
							className="mb-1.5 px-3 text-xs font-medium text-muted-foreground"
						>
							Your spaces
						</h2>
						<ul className="flex flex-col gap-0.5">
							{spaces.map((space) => (
								<li key={space.label}>
									<a
										href={`#${space.label.toLowerCase()}`}
										className="flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-sm text-muted-foreground transition-[background-color,color] duration-150 hover:bg-(--overlay-light) hover:text-title-foreground"
									>
										<span
											aria-hidden="true"
											className="grid size-4.5 place-items-center"
										>
											<span
												className={cx("size-2.5 rounded-[3px]", space.tone)}
											/>
										</span>
										{space.label}
									</a>
								</li>
							))}
						</ul>
					</section>
				</nav>

				<div className="px-4 py-3">
					<div className="rounded-ui ring ring-input dark:ring-input/30 bg-card p-2.5 shadow-xs flex items-start gap-4">
						<span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
							<span
								aria-hidden="true"
								className="iconify ph--target size-4.5"
							/>
						</span>
						<div className="flex flex-col flex-1">
							<p className="text-sm font-medium text-title-foreground">
								Q4 target
							</p>
							<p className="mt-0.5 text-xs text-muted-foreground">
								<span className="font-medium text-foreground tabular-nums">
									$1.28M
								</span>{" "}
								of $1.6M · 80%
							</p>
							<div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
								<div className="h-full w-4/5 rounded-full bg-primary" />
							</div>
						</div>
					</div>
				</div>
			</SidebarBase>
		</>
	);
}
