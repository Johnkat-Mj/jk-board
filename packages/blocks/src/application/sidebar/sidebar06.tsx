"use client";

import type { ReactNode } from "react";

import { Avatar } from "@/components/jk/avatar";
import { Button } from "@/components/jk/button";
import {
	Disclosure,
	DisclosurePanel,
	DisclosureTrigger,
} from "@/components/jk/disclosure-group";
import { Icon } from "@/components/jk/icon";
import { Link } from "@/components/jk/link";
import {
	Menu,
	MenuContent,
	MenuHeader,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuSeparator,
	MenuTrigger,
} from "@/components/jk/menu";
import { SearchField, SearchInput } from "@/components/jk/search-field";
import {
	SidebarBase,
	SidebarOverlayElement,
	SidebarProvider,
	SidebarToggler,
} from "@/components/jk/sidebar";
import { Tooltip, TooltipContent } from "@/components/jk/tooltip";
import { cx } from "@/lib/utils";

const main = [
	{ label: "Home", icon: "ph--house", current: true },
	{ label: "My tasks", icon: "ph--check-circle", count: 6 },
	{ label: "Inbox", icon: "ph--tray", unread: true },
];

type Section = {
	title: string;
	action: string;
	items: { label: string; mark: ReactNode; meta?: string }[];
};

const Square = ({ className, icon }: { className: string; icon?: string }) => (
	<span
		aria-hidden="true"
		className={cx(
			"grid size-5 shrink-0 place-items-center rounded-md text-white",
			className,
		)}
	>
		{icon ? <Icon name={icon} size="xs" /> : null}
	</span>
);

const sections: Section[] = [
	{
		title: "Insights",
		action: "New dashboard",
		items: [
			{
				label: "Reporting",
				mark: <Icon name="ph--chart-line" className="text-muted-foreground" />,
			},
			{
				label: "Portfolios",
				mark: <Icon name="ph--briefcase" className="text-muted-foreground" />,
			},
			{
				label: "Goals",
				mark: <Icon name="ph--target" className="text-muted-foreground" />,
				meta: "3",
			},
		],
	},
	{
		title: "Projects",
		action: "New project",
		items: [
			{
				label: "Shot 2025",
				mark: <Square className="bg-success" icon="ph--sparkle" />,
			},
			{
				label: "Sky Showbuzz",
				mark: <Square className="bg-warning" icon="ph--broadcast" />,
			},
			{
				label: "Design agency",
				mark: <Square className="bg-info" icon="ph--pen-nib" />,
				meta: "12",
			},
		],
	},
	{
		title: "Teams",
		action: "Invite people",
		items: [
			{
				label: "Product",
				mark: (
					<Square
						className="bg-title-foreground text-background"
						icon="ph--cube"
					/>
				),
			},
			{
				label: "Marketing",
				mark: <Square className="bg-muted-foreground" icon="ph--megaphone" />,
			},
		],
	},
];

const itemClass = cx(
	"flex h-8.5 items-center gap-2.5 rounded-lg px-2.5 text-subtitle-foreground no-underline outline-none transition-colors",
	"hover:bg-foreground/5 hover:text-title-foreground focus-visible:ring-2 focus-visible:ring-ring",
	"aria-[current=page]:bg-foreground/6 aria-[current=page]:font-medium aria-[current=page]:text-title-foreground",
);

const WorkspaceMenu = () => (
	<Menu>
		<MenuTrigger
			aria-label="Switch workspace"
			className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg p-1 text-left hover:bg-foreground/5"
		>
			<span className="grid size-7 shrink-0 place-items-center rounded-lg bg-linear-to-br from-primary to-primary/70 text-xs font-semibold text-primary-foreground">
				U
			</span>
			<span className="truncate font-semibold text-title-foreground">
				UnoSky
			</span>
			<Icon name="ph--caret-down" size="xs" className="text-muted-foreground" />
		</MenuTrigger>
		<MenuContent popover={{ placement: "bottom start" }} className="w-56">
			<MenuHeader separator>Workspaces</MenuHeader>
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--planet" />
				</MenuIcon>
				<MenuLabel>UnoSky</MenuLabel>
			</MenuItem>
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--rocket" />
				</MenuIcon>
				<MenuLabel>Launchpad</MenuLabel>
			</MenuItem>
			<MenuSeparator />
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--plus" />
				</MenuIcon>
				<MenuLabel>New workspace</MenuLabel>
			</MenuItem>
		</MenuContent>
	</Menu>
);

/** Une section repliable : titre, bouton d'ajout au survol, liste. */
const NavSection = ({ section }: { section: Section }) => (
	<Disclosure defaultExpanded className="group/section">
		<div className="flex items-center gap-1 pr-1">
			<DisclosureTrigger
				withIndicator={false}
				className="h-7 flex-1 gap-1.5 rounded-md px-2.5 text-xs font-normal text-muted-foreground hover:text-title-foreground"
			>
				{section.title}
				<Icon
					name="ph--caret-down"
					size="xs"
					className="transition-transform duration-200 group-not-aria-expanded:-rotate-90"
				/>
			</DisclosureTrigger>
			<Tooltip delay={0} closeDelay={0}>
				<Button
					variant="ghost"
					size="icon-xs"
					aria-label={section.action}
					className="size-6 opacity-0 transition-opacity group-hover/section:opacity-100 focus-visible:opacity-100"
				>
					<Icon name="ph--plus" size="xs" />
				</Button>
				<TooltipContent placement="right" offset={6} inverse>
					{section.action}
				</TooltipContent>
			</Tooltip>
		</div>
		<DisclosurePanel contentClass="p-0 text-foreground">
			<ul className="grid gap-0.5 pt-0.5 pb-2">
				{section.items.map((item) => (
					<li key={item.label}>
						<Link href="#" className={itemClass}>
							{item.mark}
							<span className="truncate">{item.label}</span>
							{item.meta ? (
								<span className="ml-auto text-xs text-muted-foreground tabular-nums">
									{item.meta}
								</span>
							) : null}
						</Link>
					</li>
				))}
			</ul>
		</DisclosurePanel>
	</Disclosure>
);

const UserMenu = () => (
	<Menu>
		<MenuTrigger
			aria-label="Account menu"
			className="flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left hover:bg-foreground/5"
		>
			<Avatar size="sm" text="JM" className="shrink-0 text-xs" />
			<span className="grid min-w-0 leading-snug">
				<span className="truncate font-medium text-title-foreground">
					Johnkat MJ
				</span>
				<span className="truncate text-xs text-muted-foreground">
					john@unosky.test
				</span>
			</span>
			<Icon
				name="ph--dots-three-vertical"
				className="ml-auto text-muted-foreground"
			/>
		</MenuTrigger>
		<MenuContent popover={{ placement: "top start" }} className="w-56">
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--user" />
				</MenuIcon>
				<MenuLabel>Profile</MenuLabel>
			</MenuItem>
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--bell" />
				</MenuIcon>
				<MenuLabel>Notifications</MenuLabel>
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

export const Sidebar06 = () => {
	return (
		<SidebarProvider>
			<div className="flex h-dvh bg-background text-sm text-foreground">
				<SidebarOverlayElement className="invisible opacity-0 transition-[opacity,visibility] duration-200 data-[state=open]:visible data-[state=open]:opacity-100 lg:hidden" />
				<SidebarBase
					aria-label="UnoSky"
					className="fixed inset-y-0 left-0 z-50 flex w-72 -translate-x-full flex-col border-r border-border bg-surface-background transition-transform duration-200 ease-out data-[state=open]:translate-x-0 lg:static lg:z-auto lg:w-64 lg:translate-x-0"
				>
					<div className="flex items-center gap-1 px-3 pt-3">
						<WorkspaceMenu />
						<Tooltip delay={0} closeDelay={0}>
							<Button variant="ghost" size="icon-sm" aria-label="New task">
								<Icon name="ph--note-pencil" className="size-4.5" />
							</Button>
							<TooltipContent placement="bottom" offset={6} inverse>
								New task
							</TooltipContent>
						</Tooltip>
					</div>
					<div className="px-3 pt-3 pb-2">
						<SearchField aria-label="Search">
							<SearchInput placeholder="Search" groupClass="h-8.5" />
						</SearchField>
					</div>

					<nav
						aria-label="Main"
						className="grid min-h-0 flex-1 content-start gap-3 overflow-y-auto px-3 pb-3"
					>
						<ul className="grid gap-0.5">
							{main.map((item) => (
								<li key={item.label}>
									<Link
										href="#"
										aria-current={item.current ? "page" : undefined}
										className={itemClass}
									>
										<Icon
											name={item.icon}
											className="size-4.5 text-muted-foreground"
										/>
										{item.label}
										{item.count ? (
											<span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1.5 text-[11px] font-medium text-primary-foreground tabular-nums">
												{item.count}
											</span>
										) : null}
										{item.unread ? (
											<span
												role="img"
												aria-label="Unread"
												className="ml-auto size-2 rounded-full bg-primary"
											/>
										) : null}
									</Link>
								</li>
							))}
						</ul>
						{sections.map((section) => (
							<NavSection key={section.title} section={section} />
						))}
					</nav>

					<div className="grid gap-2 border-t border-border p-3">
						<Button variant="outline" size="sm" className="justify-center">
							<Icon name="ph--user-plus" />
							Invite teammates
						</Button>
						<UserMenu />
					</div>
				</SidebarBase>

				<main className="flex min-w-0 flex-1 flex-col">
					<header className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-3 lg:px-6">
						<SidebarToggler aria-label="Open sidebar" className="lg:hidden">
							<Icon name="ph--sidebar-simple" className="size-4.5" />
						</SidebarToggler>
						<nav aria-label="Breadcrumb">
							<ol className="flex items-center gap-2 text-muted-foreground">
								<li>
									<Link
										href="#"
										className="text-muted-foreground no-underline hover:text-title-foreground"
									>
										UnoSky
									</Link>
								</li>
								<li aria-hidden="true">/</li>
								<li aria-current="page" className="text-title-foreground">
									Home
								</li>
							</ol>
						</nav>
					</header>
					<div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 lg:p-6">
						<div className="grid gap-2.5">
							<span className="h-5 w-56 max-w-full rounded-md bg-foreground/6" />
							<span className="h-3 w-80 max-w-full rounded-md bg-foreground/6" />
						</div>
						<div className="grid min-h-60 flex-1 place-items-center rounded-xl border border-dashed border-border text-sm text-muted-foreground">
							Page content
						</div>
					</div>
				</main>
			</div>
		</SidebarProvider>
	);
};
