import {
	SidebarBase,
	SidebarClose,
	SidebarOverlayElement,
} from "#/components/jk/sidebar";
import { type NavItem, navGroups } from "#/data/lms";
import { cx } from "#/lib/utils";

function NavLink({ item }: { item: NavItem }) {
	return (
		<a
			href={item.href}
			aria-current={item.current ? "page" : undefined}
			className={cx(
				"group/nav flex h-9 items-center gap-3 rounded-ui px-3 text-sm text-subtitle-foreground max-lg:h-11",
				"transition-colors duration-150 hover:bg-(--overlay-light) hover:text-title-foreground",
				"aria-[current=page]:bg-card aria-[current=page]:font-medium aria-[current=page]:text-title-foreground aria-[current=page]:shadow-(--card-shadow) aria-[current=page]:ring-1 aria-[current=page]:ring-(--card-ring)",
			)}
		>
			<span
				aria-hidden="true"
				className={cx(
					"iconify size-4.5 shrink-0 text-muted-foreground group-aria-[current=page]/nav:text-primary",
					item.icon,
				)}
			/>
			<span className="flex-1 truncate">{item.label}</span>
			{item.badge && (
				<span className="text-[0.8125rem] text-muted-foreground tabular-nums">
					{item.badge}
				</span>
			)}
		</a>
	);
}

function Logo() {
	return (
		<a
			href="/"
			className="flex items-center gap-2.5 rounded-ui text-[1.0625rem] font-semibold tracking-tight text-title-foreground"
		>
			<svg aria-hidden="true" viewBox="0 0 26 26" className="size-6.5">
				<rect width="26" height="26" rx="8" fill="var(--primary)" />
				<path
					d="M9 7v12h9"
					fill="none"
					stroke="var(--primary-foreground)"
					strokeWidth="2.6"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
			Lumen
		</a>
	);
}

/** Sidebar: a drawer on small screens, a fixed column from `lg` up. */
export function AppSidebar() {
	return (
		<>
			<SidebarOverlayElement className="invisible opacity-0 transition-opacity duration-200 fx-open:visible fx-open:opacity-100 lg:hidden" />
			<SidebarBase className="invisible fixed inset-y-0 left-0 z-50 flex w-70 -translate-x-full flex-col bg-surface-background transition-[translate,visibility] duration-300 ease-(--ease-drawer) fx-open:visible fx-open:translate-x-0 motion-reduce:transition-none lg:visible lg:static lg:z-auto lg:w-62 lg:shrink-0 lg:translate-x-0 lg:transition-none">
				<div className="flex h-14 shrink-0 items-center justify-between px-7 max-lg:pe-4">
					<Logo />
					<SidebarClose
						aria-label="Close sidebar"
						variant="ghost"
						className="lg:hidden"
					>
						<span
							aria-hidden="true"
							className="iconify hugeicons--cancel-01 size-5"
						/>
					</SidebarClose>
				</div>
				<nav
					aria-label="Main"
					className="flex flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-4 pt-2 pb-5"
				>
					{navGroups.map((group) => (
						<section key={group.title} aria-label={group.title}>
							<h2 className="mb-1.5 px-3 text-[0.8125rem] text-muted-foreground">
								{group.title}
							</h2>
							<ul className="flex flex-col gap-0.5">
								{group.items.map((item) => (
									<li key={item.label}>
										<NavLink item={item} />
									</li>
								))}
							</ul>
						</section>
					))}
					<div className="mt-auto">
						<NavLink
							item={{
								label: "Help center",
								icon: "hugeicons--help-circle",
								href: "#help",
							}}
						/>
					</div>
				</nav>
			</SidebarBase>
		</>
	);
}
