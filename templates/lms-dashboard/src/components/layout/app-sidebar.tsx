import { useState } from "react";
import type { Selection } from "react-aria-components";
import { Avatar } from "#/components/jk/avatar";
import { Button } from "#/components/jk/button";
import {
	Menu,
	MenuContent,
	MenuHeader,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuSection,
	MenuSeparator,
} from "#/components/jk/menu";
import {
	SidebarBase,
	SidebarClose,
	SidebarOverlayElement,
} from "#/components/jk/sidebar";
import { initials, type NavItem, navGroups, schools, user } from "#/data/lms";
import { type ThemeMode, useTheme } from "#/hooks/use-theme";
import { cx } from "#/lib/utils";

function NavLink({ item }: { item: NavItem }) {
	return (
		<li>
			<a
				href={item.href}
				aria-current={item.current ? "page" : undefined}
				className={cx(
					"group/nav flex h-9 items-center gap-3 rounded-xl px-3 text-sm text-subtitle-foreground",
					"transition-[background-color,color] duration-150 ease-(--ease-out)",
					"hover:bg-(--overlay-light) hover:text-title-foreground",
					"aria-[current=page]:bg-card aria-[current=page]:font-medium aria-[current=page]:text-title-foreground aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-border",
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
					<span className="text-xs text-muted-foreground tabular-nums">
						{item.badge}
					</span>
				)}
			</a>
		</li>
	);
}

/** Selecteur d'ecole : `Menu` React Aria, section a selection unique. */
function SchoolSwitcher() {
	const [selected, setSelected] = useState<Selection>(new Set([schools[0].id]));
	const active =
		schools.find((s) => (selected as Set<string>).has(s.id)) ?? schools[0];
	return (
		<Menu>
			<Button
				variant="outline"
				aria-label={`School: ${active.name}. Switch school`}
				className="h-auto w-full justify-start gap-3 rounded-xl bg-card px-2.5 py-2"
			>
				<span
					aria-hidden="true"
					className="grid size-8 shrink-0 place-items-center rounded-lg bg-title-foreground text-xs font-semibold text-background"
				>
					{initials(active.name)}
				</span>
				<span className="min-w-0 flex-1 text-left">
					<span className="block truncate text-sm font-medium text-title-foreground">
						{active.name}
					</span>
					<span className="block truncate text-xs font-normal text-muted-foreground">
						{active.kind}
					</span>
				</span>
				<span
					aria-hidden="true"
					className="iconify hugeicons--unfold-more size-4 text-muted-foreground"
				/>
			</Button>
			<MenuContent
				popover={{ placement: "bottom start" }}
				className="w-(--trigger-width)"
			>
				<MenuSection
					aria-label="Schools"
					selectionMode="single"
					disallowEmptySelection
					selectedKeys={selected}
					onSelectionChange={setSelected}
				>
					{schools.map((school) => (
						<MenuItem key={school.id} id={school.id} textValue={school.name}>
							<MenuLabel>{school.name}</MenuLabel>
						</MenuItem>
					))}
				</MenuSection>
				<MenuSeparator />
				<MenuItem textValue="Add a school">
					<MenuIcon aria-hidden="true">
						<span className="iconify hugeicons--add-01" />
					</MenuIcon>
					<MenuLabel>Add a school</MenuLabel>
				</MenuItem>
			</MenuContent>
		</Menu>
	);
}

const themes: { id: ThemeMode; label: string; icon: string }[] = [
	{ id: "light", label: "Light", icon: "hugeicons--sun-03" },
	{ id: "dark", label: "Dark", icon: "hugeicons--moon-02" },
	{ id: "system", label: "System", icon: "hugeicons--computer" },
];

/** Compte en bas de sidebar : profil, apparence (clair / sombre / systeme), deconnexion. */
function AccountMenu() {
	const { mode, setMode } = useTheme();
	return (
		<Menu>
			<Button
				variant="ghost"
				aria-label="Open account menu"
				className="h-auto w-full justify-start gap-3 rounded-xl px-2 py-2"
			>
				<Avatar src={user.avatar} alt="" size="sm" className="shrink-0" />
				<span className="min-w-0 flex-1 text-left">
					<span className="block truncate text-sm font-medium text-title-foreground">
						{user.email}
					</span>
					<span className="block text-xs font-normal text-muted-foreground">
						{user.role}
					</span>
				</span>
				<span
					aria-hidden="true"
					className="iconify hugeicons--unfold-more size-4 text-muted-foreground"
				/>
			</Button>
			<MenuContent
				popover={{ placement: "top start" }}
				className="w-(--trigger-width) min-w-56"
			>
				<MenuHeader separator>
					<span className="block">{user.name}</span>
					<span className="font-normal text-muted-foreground">
						{user.email}
					</span>
				</MenuHeader>
				<MenuItem textValue="Profile">
					<MenuIcon aria-hidden="true">
						<span className="iconify hugeicons--user-circle" />
					</MenuIcon>
					<MenuLabel>Profile</MenuLabel>
				</MenuItem>
				<MenuSeparator />
				<MenuSection
					label="Appearance"
					selectionMode="single"
					disallowEmptySelection
					selectedKeys={new Set([mode])}
					onSelectionChange={(keys) => {
						const [next] = keys === "all" ? [] : [...keys];
						if (next) setMode(next as ThemeMode);
					}}
				>
					{themes.map((theme) => (
						<MenuItem key={theme.id} id={theme.id} textValue={theme.label}>
							<MenuIcon aria-hidden="true">
								<span className={cx("iconify", theme.icon)} />
							</MenuIcon>
							<MenuLabel>{theme.label}</MenuLabel>
						</MenuItem>
					))}
				</MenuSection>
				<MenuSeparator />
				<MenuItem variant="destructive" textValue="Log out">
					<MenuIcon aria-hidden="true" className="text-current">
						<span className="iconify hugeicons--logout-01" />
					</MenuIcon>
					<MenuLabel>Log out</MenuLabel>
				</MenuItem>
			</MenuContent>
		</Menu>
	);
}

/** Sidebar : fixe et escamotable sur mobile, colonne collante a partir de `lg`. */
export function AppSidebar() {
	return (
		<>
			<SidebarOverlayElement className="invisible opacity-0 transition-opacity duration-200 fx-open:visible fx-open:opacity-100 lg:hidden" />
			<SidebarBase className="fixed inset-y-0 left-0 z-50 flex w-64 -translate-x-full flex-col border-r border-border bg-surface-background transition-transform duration-300 ease-(--ease-drawer) fx-open:translate-x-0 lg:sticky lg:top-0 lg:z-auto lg:h-dvh lg:translate-x-0 lg:transition-none">
				<div className="flex h-16 shrink-0 items-center justify-between px-5">
					<a
						href="/"
						className="flex items-center gap-2"
						aria-label="Lumen home"
					>
						<span className="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground shadow-xs">
							<span
								aria-hidden="true"
								className="iconify hugeicons--mortarboard-02 size-4"
							/>
						</span>
						<span className="text-lg font-semibold tracking-tight text-title-foreground">
							Lumen<span className="text-primary">.</span>
						</span>
					</a>
					<SidebarClose
						aria-label="Close sidebar"
						variant="ghost"
						className="lg:hidden"
					>
						<span
							aria-hidden="true"
							className="iconify hugeicons--sidebar-left size-4.5"
						/>
					</SidebarClose>
				</div>

				<div className="px-4">
					<SchoolSwitcher />
				</div>

				<nav
					aria-label="Main"
					className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 py-6"
				>
					{navGroups.map((group, index) => (
						<section key={group.title} aria-labelledby={`nav-${index}`}>
							<h2
								id={`nav-${index}`}
								className="mb-1.5 px-3 text-xs font-medium text-muted-foreground"
							>
								{group.title}
							</h2>
							<ul className="flex flex-col gap-0.5">
								{group.items.map((item) => (
									<NavLink key={item.label} item={item} />
								))}
							</ul>
						</section>
					))}
				</nav>

				<div className="flex flex-col gap-0.5 px-4 pb-3">
					<a
						href="#docs"
						className="flex h-9 items-center gap-3 rounded-xl px-3 text-sm text-subtitle-foreground transition-colors duration-150 hover:bg-(--overlay-light) hover:text-title-foreground"
					>
						<span
							aria-hidden="true"
							className="iconify hugeicons--book-open-01 size-4.5 text-muted-foreground"
						/>
						<span className="flex-1">Documentation</span>
						<span
							aria-hidden="true"
							className="iconify hugeicons--link-square-02 size-4 text-muted-foreground"
						/>
					</a>
					<a
						href="#settings"
						className="flex h-9 items-center gap-3 rounded-xl px-3 text-sm text-subtitle-foreground transition-colors duration-150 hover:bg-(--overlay-light) hover:text-title-foreground"
					>
						<span
							aria-hidden="true"
							className="iconify hugeicons--settings-01 size-4.5 text-muted-foreground"
						/>
						Settings
					</a>
					<div className="mt-2 border-t border-border pt-2">
						<AccountMenu />
					</div>
				</div>
			</SidebarBase>
		</>
	);
}
