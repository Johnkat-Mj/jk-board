import { useState } from "react";
import { SidebarItem } from "../atoms/sidebar-item";
import { sidebarGroups, workspaces } from "../data/sidebar-items";
import { Button } from "../jk/button";
import {
	Menu,
	MenuContent,
	MenuDescription,
	MenuHeader,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuSection,
	MenuSeparator,
} from "../jk/menu";
import { SidebarBase, SidebarOverlayElement } from "../jk/sidebar";
import { Icon } from "../jk/icon";

export const DashSidebar = () => {
	const [activeId, setActiveId] = useState(workspaces[0].id);
	const active = workspaces.find((w) => w.id === activeId) ?? workspaces[0];

	return (
		<>
			<SidebarOverlayElement className="invisible opacity-0 lg:hidden fx-open:visible fx-open:opacity-100" />
			<SidebarBase className="fixed left-0 z-50 flex h-dvh w-64 -translate-x-full flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-transform duration-300 ease-(--ease-drawer) fx-open:translate-x-0 lg:translate-x-0 lg:transition-none">
				{/* Brand header */}
				<div className="flex h-16 shrink-0 items-center gap-3 px-4">
					<div className="grid size-9 shrink-0 place-items-center rounded-xl bg-sidebar-foreground text-sidebar shadow-xs">
						<span
							aria-hidden="true"
							className="iconify solar--shop-2-bold size-4"
						/>
					</div>
					<div className="min-w-0 flex-1">
						<span className="block truncate text-sm font-semibold tracking-tight text-sidebar-foreground">
							ShopFlow
						</span>
						<span className="block text-xs leading-4 text-sidebar-muted">
							Commerce Suite
						</span>
					</div>
				</div>

				{/* Workspace switcher */}
				<div className="px-3">
					<Menu>
						<Button
							variant="ghost"
							aria-label="Switch workspace"
							className="flex h-auto w-full cursor-pointer items-center gap-2.5 rounded-xl bg-sidebar-accent/70 px-2.5 py-2 text-left ring-1 ring-sidebar-border transition-colors hover:bg-sidebar-active"
						>
							<span
								className={`grid size-9 shrink-0 place-items-center rounded-xl ${active.tone}`}
							>
								<Icon name={active.icon} />
							</span>
							<span className="min-w-0 flex-1">
								<span className="block truncate text-[13px] leading-4 font-semibold text-sidebar-foreground">
									{active.name}
								</span>
								<span className="mt-0.5 block truncate text-xs leading-4 text-sidebar-muted">
									{active.plan}
								</span>
							</span>
							<span
								aria-hidden="true"
								className="iconify solar--alt-arrow-down-linear size-4 shrink-0 text-sidebar-muted"
							/>
						</Button>
						<MenuContent
							popover={{ placement: "bottom start" }}
							className="min-w-60"
							selectionMode="single"
							selectedKeys={[activeId]}
							onAction={(key) => setActiveId(String(key))}
						>
							<MenuHeader separator>Workspaces</MenuHeader>
							<MenuSection>
								{workspaces.map((ws) => (
									<MenuItem key={ws.id} id={ws.id} textValue={ws.name}>
										<MenuIcon
											aria-hidden="true"
											className={`grid aspect-square place-items-center rounded-md ${ws.tone}`}
										>
											<Icon name={ws.icon} />
										</MenuIcon>
										<MenuLabel className="font-medium">{ws.name}</MenuLabel>
										<MenuDescription>{ws.plan}</MenuDescription>
									</MenuItem>
								))}
							</MenuSection>
							<MenuSeparator />
							<MenuItem>
								<MenuIcon aria-hidden="true">
									<Icon name="solar--add-circle-bold" />
								</MenuIcon>
								<MenuLabel>Add workspace</MenuLabel>
							</MenuItem>
							<MenuItem>
								<MenuIcon aria-hidden="true">
									<Icon name="solar--settings-bold" />
								</MenuIcon>
								<MenuLabel>Workspace settings</MenuLabel>
							</MenuItem>
						</MenuContent>
					</Menu>
				</div>

				{/* Navigation */}
				<nav className="flex-1 space-y-5 overflow-y-auto px-4 py-5">
					{sidebarGroups.map((group) => (
						<div key={group.id}>
							<span className="mb-2 block px-2.5 text-sm text-sidebar-muted/80">
								{group.title}
							</span>
							<ul className="flex flex-col gap-0.5">
								{group.items.map((item) => (
									<SidebarItem key={item.id} {...item} />
								))}
							</ul>
						</div>
					))}
				</nav>

				{/* Upgrade card */}
				<div className="px-3 pb-2">
					<div className="overflow-hidden rounded-xl bg-sidebar-accent p-4 ring-1 ring-sidebar-border">
						<div className="flex items-center gap-2">
							<span className="grid size-7 place-items-center rounded-lg bg-sidebar-primary/15 text-sidebar-primary">
								<span
									aria-hidden="true"
									className="iconify solar--rocket-2-bold size-3.5"
								/>
							</span>
							<p className="text-sm font-semibold text-sidebar-foreground">
								Upgrade to Pro
							</p>
						</div>
						<p className="mt-2 text-xs leading-relaxed text-sidebar-muted">
							Advanced analytics, unlimited exports & priority support.
						</p>
						<Button
							size="xs"
							className="mt-3 w-full justify-center bg-sidebar-foreground text-sidebar hover:bg-sidebar-foreground/90"
						>
							Upgrade now
						</Button>
					</div>
				</div>
			</SidebarBase>
		</>
	);
};
