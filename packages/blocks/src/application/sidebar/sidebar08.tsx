"use client";

import { useState } from "react";
import type { Selection } from "react-aria-components";
import { Icon } from "@/components/jk/icon";
import { Link } from "@/components/jk/link";
import {
	Menu,
	MenuContent,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuSection,
	MenuSeparator,
	MenuTrigger,
} from "@/components/jk/menu";
import {
	SidebarBase,
	SidebarClose,
	SidebarOverlayElement,
	SidebarProvider,
	SidebarToggler,
} from "@/components/jk/sidebar";
import { cx } from "@/lib/utils";

type NavItem = {
	label: string;
	icon: string;
	badge?: string;
	current?: boolean;
};

const mainNav: NavItem[] = [
	{ label: "Dashboard", icon: "ph--squares-four", current: true },
	{ label: "Pipeline", icon: "ph--kanban" },
	{ label: "Contacts", icon: "ph--users-three" },
	{ label: "Accounts", icon: "ph--buildings" },
	{ label: "Tasks", icon: "ph--check-square", badge: "12" },
	{ label: "Calendar", icon: "ph--calendar-blank" },
	{ label: "Inbox", icon: "ph--tray", badge: "5" },
	{ label: "Reports", icon: "ph--chart-line-up" },
];

const spaces = [
	{ label: "Enterprise", tone: "bg-chart-1" },
	{ label: "Mid-market", tone: "bg-chart-2" },
	{ label: "Partners", tone: "bg-chart-3" },
	{ label: "Renewals", tone: "bg-chart-5" },
];

const workspaces = [
	{ id: "meridian", name: "Meridian Sales", icon: "ph--compass-fill" },
	{ id: "northwind", name: "Northwind Labs", icon: "ph--wind" },
];

const linkClass =
	"group/nav flex h-8 items-center gap-2.5 rounded-ui px-2.5 text-sm text-muted-foreground no-underline outline-none transition-colors duration-150 hover:bg-foreground/5 hover:text-title-foreground focus-visible:ring-2 focus-visible:ring-ring max-lg:h-10";

const WorkspaceTile = ({ icon }: { icon: string }) => (
	<span className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground shadow-xs">
		<Icon name={icon} />
	</span>
);

const WorkspaceSwitcher = () => {
	const [selected, setSelected] = useState<Selection>(new Set(["meridian"]));
	const active =
		workspaces.find((w) => selected !== "all" && selected.has(w.id)) ??
		workspaces[0];
	return (
		<Menu>
			<MenuTrigger
				aria-label={`Workspace: ${active.name}. Switch workspace`}
				className="flex min-w-0 flex-1 items-center gap-2.5 rounded-ui p-1.5 text-left hover:bg-foreground/5"
			>
				<WorkspaceTile icon={active.icon} />
				<span className="truncate font-medium tracking-tight text-title-foreground">
					{active.name}
				</span>
				<Icon
					name="ph--caret-up-down"
					className="ml-auto shrink-0 text-muted-foreground"
				/>
			</MenuTrigger>
			<MenuContent popover={{ placement: "bottom start" }} className="w-64">
				<MenuSection
					label="Workspaces"
					selectionMode="single"
					disallowEmptySelection
					selectedKeys={selected}
					onSelectionChange={setSelected}
				>
					{workspaces.map((w) => (
						<MenuItem key={w.id} id={w.id} textValue={w.name}>
							<MenuIcon>
								<Icon name={w.icon} />
							</MenuIcon>
							<MenuLabel>{w.name}</MenuLabel>
						</MenuItem>
					))}
				</MenuSection>
				<MenuSeparator />
				<MenuItem>
					<MenuIcon>
						<Icon name="ph--plus" />
					</MenuIcon>
					<MenuLabel>Create workspace</MenuLabel>
				</MenuItem>
				<MenuItem>
					<MenuIcon>
						<Icon name="ph--user-plus" />
					</MenuIcon>
					<MenuLabel>Invite members</MenuLabel>
				</MenuItem>
			</MenuContent>
		</Menu>
	);
};

const AppSidebar = () => (
	<>
		<SidebarOverlayElement className="invisible opacity-0 transition-[opacity,visibility] duration-200 data-[state=open]:visible data-[state=open]:opacity-100 lg:hidden" />
		<SidebarBase
			aria-label="Meridian"
			className="invisible fixed inset-y-0 left-0 z-50 flex w-72 -translate-x-full flex-col transition-[translate,visibility] duration-200 ease-out data-[state=open]:visible data-[state=open]:translate-x-0 motion-reduce:transition-none lg:visible lg:static lg:z-auto lg:w-64 lg:shrink-0 lg:translate-x-0 lg:transition-none border-r border-border bg-muted dark:bg-background"
		>
			<div className="flex shrink-0 items-center gap-1 px-4 pt-3 pb-2">
				<WorkspaceSwitcher />
				<SidebarClose
					aria-label="Close sidebar"
					variant="ghost"
					className="lg:hidden"
				>
					<Icon name="ph--x" />
				</SidebarClose>
			</div>
			<nav
				aria-label="Main"
				className="flex flex-1 flex-col gap-7 overflow-y-auto overscroll-contain px-4 py-3"
			>
				<ul className="grid gap-0.5">
					{mainNav.map((item) => (
						<li key={item.label}>
							<Link
								href="#"
								aria-current={item.current ? "page" : undefined}
								className={cx(
									linkClass,
									"aria-[current=page]:bg-background aria-[current=page]:text-title-foreground aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-border dark:aria-[current=page]:bg-card",
								)}
							>
								<Icon
									name={item.icon}
									className="shrink-0 group-aria-[current=page]/nav:text-primary"
								/>
								<span className="flex-1 truncate">{item.label}</span>
								{item.badge ? (
									<span className="min-w-5 rounded-md bg-primary/10 px-1.5 text-center text-xs font-medium text-primary tabular-nums">
										{item.badge}
									</span>
								) : null}
							</Link>
						</li>
					))}
				</ul>
				<section aria-label="Your spaces">
					<h2 className="mb-1.5 px-2.5 text-xs font-medium text-muted-foreground">
						Your spaces
					</h2>
					<ul className="grid gap-0.5">
						{spaces.map((space) => (
							<li key={space.label}>
								<Link href="#" className={linkClass}>
									<span
										aria-hidden="true"
										className="grid size-4 place-items-center"
									>
										<span
											className={cx("size-2.5 rounded-[3px]", space.tone)}
										/>
									</span>
									{space.label}
								</Link>
							</li>
						))}
					</ul>
				</section>
			</nav>
			<div className="px-4 pt-2 pb-4">
				<div className="flex items-start gap-3 rounded-xl border border-border-card bg-background p-3 shadow-xs dark:bg-card">
					<span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
						<Icon name="ph--target" className="size-4.5" />
					</span>
					<div className="min-w-0 flex-1">
						<p className="font-medium text-title-foreground">Q4 target</p>
						<p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
							$1.28M of $1.6M · 80%
						</p>
						<div
							aria-hidden="true"
							className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-muted"
						>
							<div className="h-full w-4/5 rounded-full bg-primary" />
						</div>
					</div>
				</div>
			</div>
		</SidebarBase>
	</>
);

/** Zone de contenu volontairement vide : le bloc, c'est la sidebar. */
const PageBody = () => (
	<div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-6">
		<div className="grid gap-2.5">
			<span className="h-5 w-56 max-w-full rounded-md bg-foreground/6" />
			<span className="h-3 w-80 max-w-full rounded-md bg-foreground/6" />
		</div>
		<div className="grid min-h-60 flex-1 place-items-center rounded-xl border border-dashed border-border text-sm text-muted-foreground">
			Page content
		</div>
	</div>
);

export const Sidebar08 = () => (
	<SidebarProvider>
		<div className="flex h-dvh bg-background text-sm text-foreground">
			<AppSidebar />
			<main className="flex min-w-0 flex-1 flex-col">
				<header className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-3 lg:px-6">
					<SidebarToggler aria-label="Open sidebar" className="lg:hidden">
						<Icon name="ph--sidebar-simple" className="size-4.5" />
					</SidebarToggler>
					<p className="font-medium text-title-foreground">Dashboard</p>
				</header>
				<PageBody />
			</main>
		</div>
	</SidebarProvider>
);
