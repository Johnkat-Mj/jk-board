"use client";

import { useState } from "react";
import type { Selection } from "react-aria-components";
import { Avatar } from "@/components/jk/avatar";
import { Button } from "@/components/jk/button";
import { Icon } from "@/components/jk/icon";
import { Input, InputGroup, InputLeading } from "@/components/jk/input";
import { Link } from "@/components/jk/link";
import {
	Menu,
	MenuContent,
	MenuHeader,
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

const UserMenu = () => (
	<Menu>
		<MenuTrigger
			aria-label="Open account menu"
			className="flex h-10 items-center gap-2.5 rounded-ui px-1.5 text-left hover:bg-foreground/5"
		>
			<Avatar
				size="sm"
				text="DC"
				className="shrink-0 bg-foreground/10 text-xs"
			/>
			<span className="hidden leading-tight sm:block">
				<span className="block font-medium text-title-foreground">
					Daniel Carter
				</span>
				<span className="block text-xs text-muted-foreground">
					Sales Director
				</span>
			</span>
			<Icon
				name="ph--caret-down"
				className="hidden text-muted-foreground sm:block"
			/>
		</MenuTrigger>
		<MenuContent popover={{ placement: "bottom end" }} className="min-w-56">
			<MenuHeader separator>
				<span className="block">Daniel Carter</span>
				<span className="font-normal text-muted-foreground">
					daniel@meridian.app
				</span>
			</MenuHeader>
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--user" />
				</MenuIcon>
				<MenuLabel>Profile</MenuLabel>
			</MenuItem>
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--gear-six" />
				</MenuIcon>
				<MenuLabel>Settings</MenuLabel>
			</MenuItem>
			<MenuSeparator />
			<MenuItem variant="destructive">
				<MenuIcon>
					<Icon name="ph--sign-out" className="text-current" />
				</MenuIcon>
				<MenuLabel>Log out</MenuLabel>
			</MenuItem>
		</MenuContent>
	</Menu>
);

/** Emplacement d'une carte : un titre, puis la place du contenu. */
const CardSlot = ({ className }: { className?: string }) => (
	<div
		className={cx(
			"min-w-0 rounded-xl border border-border-card bg-card p-4 shadow-xs",
			className,
		)}
	>
		<span className="block h-2.5 w-24 max-w-full rounded-md bg-foreground/10" />
		<span className="mt-3 block h-4 w-16 max-w-full rounded-md bg-foreground/6" />
	</div>
);

/** Contenu a gauche, colonne de suivi a droite a partir de `xl`. */
export const Shell05 = () => (
	<SidebarProvider>
		<div className="flex h-dvh bg-muted text-sm text-foreground dark:bg-background">
			<AppSidebar />
			<div className="flex min-w-0 flex-1 flex-col">
				<header className="flex h-16 shrink-0 items-center gap-3 px-4 sm:px-6">
					<SidebarToggler aria-label="Open sidebar" className="lg:hidden">
						<Icon name="ph--sidebar-simple" className="size-4.5" />
					</SidebarToggler>
					<search className="max-w-md flex-1 max-sm:hidden">
						<InputGroup className="bg-background shadow-xs dark:bg-card">
							<InputLeading absolute>
								<Icon
									name="ph--magnifying-glass"
									className="text-muted-foreground"
								/>
							</InputLeading>
							<Input
								variant="unstyled"
								placeholder="Search"
								aria-label="Search"
								className="ps-10"
							/>
						</InputGroup>
					</search>
					<div className="ml-auto flex items-center gap-2">
						<Button variant="outline" className="hidden xl:inline-flex">
							<Icon
								name="ph--calendar-blank"
								className="text-muted-foreground"
							/>
							Oct 1 – Oct 31, 2026
						</Button>
						<Button
							variant="ghost"
							size="icon"
							aria-label="Notifications, 3 unread"
							className="relative"
						>
							<Icon name="ph--bell" className="size-4.5" />
							<span className="absolute top-2 right-2 size-2 rounded-full bg-primary ring-2 ring-muted dark:ring-background" />
						</Button>
						<UserMenu />
					</div>
				</header>
				<div className="flex-1 overflow-y-auto">
					<div className="mx-auto grid max-w-336 gap-3.5 px-4 pb-6 sm:px-6 xl:grid-cols-[minmax(0,1fr)_21rem]">
						<main className="flex min-w-0 flex-col gap-3.5">
							<div>
								<h1 className="text-xl font-medium tracking-tight text-title-foreground">
									Sales overview
								</h1>
								<p className="mt-1 text-muted-foreground">
									Track your pipeline and see what moves revenue this month.
								</p>
							</div>
							<div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
								<CardSlot className="h-28" />
								<CardSlot className="h-28" />
								<CardSlot className="h-28" />
								<CardSlot className="h-28" />
							</div>
							<CardSlot className="h-80" />
							<div className="grid gap-3.5 lg:grid-cols-2">
								<CardSlot className="h-70" />
								<CardSlot className="h-70" />
							</div>
						</main>
						<aside
							aria-label="Highlights"
							className="flex min-w-0 flex-col gap-3.5"
						>
							<CardSlot className="h-72" />
							<CardSlot className="h-64" />
							<CardSlot className="h-56" />
						</aside>
					</div>
				</div>
			</div>
		</div>
	</SidebarProvider>
);
