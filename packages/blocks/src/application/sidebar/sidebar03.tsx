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
		title: "Teaching",
		items: [
			{ label: "Overview", icon: "ph--house", current: true },
			{ label: "Courses", icon: "ph--book-open" },
			{ label: "Assignments", icon: "ph--note-pencil", badge: "14" },
			{ label: "Live sessions", icon: "ph--video-camera" },
			{ label: "Certificates", icon: "ph--certificate" },
		],
	},
	{
		title: "People",
		items: [
			{ label: "Students", icon: "ph--users-three" },
			{ label: "Inbox", icon: "ph--tray", badge: "3" },
		],
	},
	{
		title: "School",
		items: [
			{ label: "Payouts", icon: "ph--wallet" },
			{ label: "Settings", icon: "ph--gear-six" },
		],
	},
];

const NavLink = ({ item }: { item: NavItem }) => (
	<Link
		href="#"
		aria-current={item.current ? "page" : undefined}
		className={cx(
			"group/nav flex h-9 items-center gap-3 rounded-ui px-3 text-sm text-subtitle-foreground no-underline outline-none transition-colors duration-150 max-lg:h-11",
			"hover:bg-foreground/5 hover:text-title-foreground focus-visible:ring-2 focus-visible:ring-ring",
			"aria-[current=page]:bg-background aria-[current=page]:font-medium aria-[current=page]:text-title-foreground aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-border dark:aria-[current=page]:bg-card",
		)}
	>
		<Icon
			name={item.icon}
			className="size-4.5 shrink-0 text-muted-foreground group-aria-[current=page]/nav:text-primary"
		/>
		<span className="flex-1 truncate">{item.label}</span>
		{item.badge ? (
			<span className="text-[0.8125rem] text-muted-foreground tabular-nums">
				{item.badge}
			</span>
		) : null}
	</Link>
);

/** Un tiroir sur petit ecran, une colonne fixe a partir de `lg`. */
const AppSidebar = () => (
	<>
		<SidebarOverlayElement className="invisible opacity-0 transition-[opacity,visibility] duration-200 data-[state=open]:visible data-[state=open]:opacity-100 lg:hidden" />
		<SidebarBase
			aria-label="Lumen"
			className="invisible fixed inset-y-0 left-0 z-50 flex w-70 -translate-x-full flex-col transition-[translate,visibility] duration-200 ease-out data-[state=open]:visible data-[state=open]:translate-x-0 motion-reduce:transition-none lg:visible lg:static lg:z-auto lg:w-62 lg:shrink-0 lg:translate-x-0 lg:transition-none bg-muted dark:bg-background"
		>
			<div className="flex h-14 shrink-0 items-center justify-between px-7 max-lg:pe-4">
				<Link
					href="#"
					className="flex items-center gap-2.5 rounded-ui text-[1.0625rem] font-semibold tracking-tight text-title-foreground no-underline"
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
				className="flex flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-4 pt-2 pb-5"
			>
				{groups.map((group) => (
					<section key={group.title} aria-label={group.title}>
						<h2 className="mb-1.5 px-3 text-[0.8125rem] font-normal text-muted-foreground">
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
				<div className="mt-auto">
					<NavLink item={{ label: "Help center", icon: "ph--question" }} />
				</div>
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

export const Sidebar03 = () => (
	<SidebarProvider>
		<div className="flex h-dvh bg-muted text-sm text-foreground dark:bg-background">
			<AppSidebar />
			<div className="flex min-w-0 flex-1 flex-col px-2 pb-2">
				<header className="flex h-14 shrink-0 items-center gap-2 px-2 lg:px-4">
					<SidebarToggler aria-label="Open sidebar" className="lg:hidden">
						<Icon name="ph--sidebar-simple" className="size-4.5" />
					</SidebarToggler>
					<p className="font-medium text-title-foreground">Overview</p>
				</header>
				<main className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-xs dark:bg-card">
					<PageBody />
				</main>
			</div>
		</div>
	</SidebarProvider>
);
