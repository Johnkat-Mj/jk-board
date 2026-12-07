"use client";

import { Icon } from "@/components/jk/icon";
import { Link } from "@/components/jk/link";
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

const groups: { title: string; items: NavItem[] }[] = [
	{
		title: "Workspace",
		items: [
			{ label: "Overview", icon: "ph--house" },
			{ label: "Workflows", icon: "ph--flow-arrow" },
			{ label: "Templates", icon: "ph--squares-four", badge: "180" },
			{ label: "Workflow Builder", icon: "ph--tree-structure" },
			{ label: "AI Configuration", icon: "ph--sparkle" },
			{ label: "Test Run", icon: "ph--play-circle" },
			{ label: "Review Queue", icon: "ph--tray" },
			{ label: "Analytics", icon: "ph--chart-bar", current: true },
		],
	},
	{
		title: "Operations",
		items: [
			{ label: "Runs & Logs", icon: "ph--list-bullets" },
			{ label: "Exceptions", icon: "ph--warning-circle" },
			{ label: "Connectors", icon: "ph--plugs-connected" },
			{ label: "Data Sources", icon: "ph--database" },
		],
	},
	{
		title: "Administration",
		items: [
			{ label: "Team & Permissions", icon: "ph--users-three" },
			{ label: "Notifications", icon: "ph--bell", badge: "78" },
			{ label: "Usage & Billing", icon: "ph--credit-card" },
			{ label: "Audit Log", icon: "ph--clock-counter-clockwise" },
			{ label: "System Settings", icon: "ph--gear-six" },
		],
	},
];

const NavLink = ({ item }: { item: NavItem }) => (
	<Link
		href="#"
		aria-current={item.current ? "page" : undefined}
		className={cx(
			"group/nav flex h-8 items-center gap-2 rounded-lg border border-transparent px-2.5 text-sm text-muted-foreground no-underline outline-none transition-colors max-lg:h-10",
			"hover:bg-foreground/5 hover:text-title-foreground focus-visible:ring-2 focus-visible:ring-ring",
			"aria-[current=page]:border-border aria-[current=page]:bg-background aria-[current=page]:text-title-foreground aria-[current=page]:shadow-xs dark:aria-[current=page]:bg-card",
		)}
	>
		<Icon
			name={item.icon}
			className="size-3.5 shrink-0 group-aria-[current=page]/nav:text-primary"
		/>
		<span className="flex-1 truncate">{item.label}</span>
		{item.badge ? (
			<span className="shrink-0 rounded-md bg-background px-1.5 text-xs text-foreground tabular-nums shadow-xs ring-1 ring-border dark:bg-card">
				{item.badge}
			</span>
		) : null}
	</Link>
);

const AppSidebar = () => (
	<>
		<SidebarOverlayElement className="invisible opacity-0 transition-[opacity,visibility] duration-200 data-[state=open]:visible data-[state=open]:opacity-100 lg:hidden" />
		<SidebarBase
			aria-label="Axon"
			className="invisible fixed inset-y-0 left-0 z-50 flex w-72 -translate-x-full flex-col transition-[translate,visibility] duration-200 ease-out data-[state=open]:visible data-[state=open]:translate-x-0 motion-reduce:transition-none lg:visible lg:static lg:z-auto lg:w-64 lg:shrink-0 lg:translate-x-0 lg:transition-none border-r border-border bg-surface-background dark:bg-background"
		>
			<div className="flex h-16 shrink-0 items-center justify-between px-5 max-lg:pe-4">
				<Link
					href="#"
					className="flex items-center gap-2 text-base font-semibold tracking-tight text-title-foreground no-underline"
				>
					<span className="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground shadow-xs">
						<Icon name="ph--lightning-fill" />
					</span>
					Axon
				</Link>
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
				className="flex flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-4 pb-6"
			>
				{groups.map((group, index) => (
					<section
						key={group.title}
						aria-label={group.title}
						className={cx(index > 0 && "border-t border-border pt-4")}
					>
						<h2 className="px-2.5 pb-2 text-sm font-normal text-muted-foreground">
							{group.title}
						</h2>
						<ul className="grid gap-0.5">
							{group.items.map((item) => (
								<li key={item.label}>
									<NavLink item={item} />
								</li>
							))}
						</ul>
					</section>
				))}
			</nav>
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

export const Sidebar05 = () => (
	<SidebarProvider>
		<div className="flex h-dvh bg-background text-sm text-foreground">
			<AppSidebar />
			<main className="flex min-w-0 flex-1 flex-col">
				<header className="flex h-16 shrink-0 items-center gap-2 border-b border-border px-3 lg:px-6">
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
									Workspace
								</Link>
							</li>
							<li aria-hidden="true">/</li>
							<li aria-current="page" className="text-title-foreground">
								Analytics
							</li>
						</ol>
					</nav>
				</header>
				<PageBody />
			</main>
		</div>
	</SidebarProvider>
);
