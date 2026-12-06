"use client";

import { useState } from "react";
import { Avatar } from "@/components/jk/avatar";
import { Button } from "@/components/jk/button";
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
import {
	SidebarBase,
	SidebarOverlayElement,
	SidebarProvider,
	SidebarToggler,
} from "@/components/jk/sidebar";
import { Tooltip, TooltipContent } from "@/components/jk/tooltip";
import { cx } from "@/lib/utils";

const mainMenu = [
	{ label: "Dashboard", icon: "ph--squares-four", current: true },
	{ label: "Leads", icon: "ph--funnel", count: 32 },
	{ label: "Contacts", icon: "ph--address-book" },
	{ label: "Projects", icon: "ph--kanban" },
	{ label: "Analytics", icon: "ph--chart-line-up" },
];

const topics = [
	{ label: "Sky Agency Website", tone: "bg-info", unread: 4 },
	{ label: "Invoice Gen", tone: "bg-warning" },
	{ label: "Sky Show", tone: "bg-success", unread: 1 },
	{ label: "Leap Vibe", tone: "bg-destructive" },
];

/** L'élément actif porte une barre d'accent contre le bord intérieur de la carte. */
const itemClass = cx(
	"relative flex h-9 items-center gap-3 rounded-lg px-3 text-subtitle-foreground no-underline outline-none transition-colors",
	"hover:bg-foreground/5 hover:text-title-foreground focus-visible:ring-2 focus-visible:ring-ring",
	"aria-[current=page]:bg-primary/8 aria-[current=page]:font-medium aria-[current=page]:text-title-foreground",
	"before:absolute before:inset-y-2 before:-left-3 before:w-1 before:rounded-r-full before:bg-primary before:opacity-0 aria-[current=page]:before:opacity-100",
);

const ProfileMenu = () => (
	<Menu>
		<MenuTrigger
			aria-label="Account menu"
			className="flex w-full items-center gap-2.5 rounded-xl border border-border bg-background p-2 text-left shadow-xs hover:bg-foreground/3 dark:bg-card"
		>
			<span className="relative shrink-0">
				<Avatar size="sm" text="JM" className="text-xs" />
				<span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-success ring-2 ring-background" />
			</span>
			<span className="grid min-w-0 leading-snug">
				<span className="truncate font-medium text-title-foreground">
					Johnkat MJ
				</span>
				<span className="truncate text-xs text-muted-foreground">
					Sales lead
				</span>
			</span>
			<Icon
				name="ph--caret-up-down"
				className="ml-auto text-muted-foreground"
			/>
		</MenuTrigger>
		<MenuContent popover={{ placement: "top start" }} className="w-60">
			<MenuHeader separator>
				<span className="grid leading-snug">
					<span className="font-medium text-title-foreground">Johnkat MJ</span>
					<span className="text-xs font-normal text-muted-foreground">
						john@unolead.test
					</span>
				</span>
			</MenuHeader>
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--pencil-simple" />
				</MenuIcon>
				<MenuLabel>Edit profile</MenuLabel>
			</MenuItem>
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--password" />
				</MenuIcon>
				<MenuLabel>Password</MenuLabel>
			</MenuItem>
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--wallet" />
				</MenuIcon>
				<MenuLabel>Billing</MenuLabel>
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

const WhatsNew = () => {
	const [open, setOpen] = useState(true);
	if (!open) return null;
	return (
		<div className="relative grid gap-1 rounded-xl bg-muted/70 p-3 pr-8">
			<Button
				variant="ghost"
				size="icon-xs"
				aria-label="Dismiss"
				className="absolute top-1.5 right-1.5 size-6"
				onPress={() => setOpen(false)}
			>
				<Icon name="ph--x" size="xs" />
			</Button>
			<span className="flex items-center gap-1.5 font-medium text-title-foreground">
				<Icon name="ph--sparkle" size="xs" className="text-primary" />
				What's new in 2.4
			</span>
			<span className="text-xs text-muted-foreground">
				Lead scoring and a faster pipeline view.
			</span>
			<Link
				href="#"
				className="mt-1 w-fit text-xs font-medium text-primary no-underline hover:underline"
			>
				Read the changelog
			</Link>
		</div>
	);
};

export const Sidebar05 = () => {
	return (
		<SidebarProvider>
			<div className="flex h-dvh bg-muted text-sm text-foreground dark:bg-background">
				<SidebarOverlayElement className="invisible opacity-0 transition-[opacity,visibility] duration-200 data-[state=open]:visible data-[state=open]:opacity-100 lg:hidden" />
				<SidebarBase
					aria-label="UnoLead"
					className="fixed inset-y-2 left-2 z-50 flex w-72 -translate-x-[calc(100%+1rem)] flex-col gap-1 overflow-hidden rounded-2xl border border-border bg-background p-3 shadow-lg transition-transform duration-200 ease-out data-[state=open]:translate-x-0 lg:static lg:m-3 lg:mr-0 lg:w-64 lg:translate-x-0 lg:shadow-xs dark:bg-card"
				>
					<div className="flex shrink-0 items-center gap-2.5 px-1 pb-3">
						<span className="grid size-9 shrink-0 place-items-center rounded-xl bg-title-foreground text-background">
							<Icon name="ph--lightning" />
						</span>
						<span className="grid leading-tight">
							<span className="font-semibold text-title-foreground">
								UnoLead
							</span>
							<span className="text-xs text-muted-foreground">v2.4</span>
						</span>
						<Tooltip delay={0} closeDelay={0}>
							<Button
								variant="outline"
								size="icon-xs"
								aria-label="New lead"
								className="ml-auto"
							>
								<Icon name="ph--plus" size="xs" />
							</Button>
							<TooltipContent placement="bottom" offset={6} inverse>
								New lead
							</TooltipContent>
						</Tooltip>
					</div>

					{/* Seule la navigation défile : en-tête et pied restent visibles. */}
					<div className="-mx-3 grid min-h-0 flex-1 content-start overflow-y-auto overscroll-contain px-3 [scrollbar-width:thin]">
						<nav aria-label="Main menu" className="grid gap-0.5">
							<p className="px-3 pb-1.5 text-xs text-muted-foreground">
								Main menu
							</p>
							{mainMenu.map((item) => (
								<Link
									key={item.label}
									href="#"
									aria-current={item.current ? "page" : undefined}
									className={itemClass}
								>
									<Icon
										name={item.icon}
										className={cx(
											"size-4.5",
											item.current ? "text-primary" : "text-muted-foreground",
										)}
									/>
									{item.label}
									{item.count ? (
										<span className="ml-auto text-xs text-muted-foreground tabular-nums">
											{item.count}
										</span>
									) : null}
								</Link>
							))}
						</nav>

						<nav aria-label="Topics" className="grid gap-0.5 pt-4">
							<p className="flex items-center justify-between px-3 pb-1.5 text-xs text-muted-foreground">
								Topics
								<Link
									href="#"
									className="text-xs text-muted-foreground no-underline hover:text-title-foreground"
								>
									See all
								</Link>
							</p>
							{topics.map((topic) => (
								<Link key={topic.label} href="#" className={itemClass}>
									<span
										aria-hidden="true"
										className={cx("size-2 shrink-0 rounded-full", topic.tone)}
									/>
									<span className="truncate">{topic.label}</span>
									{topic.unread ? (
										<span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1.5 text-[11px] font-medium text-primary-foreground tabular-nums">
											{topic.unread}
										</span>
									) : null}
								</Link>
							))}
						</nav>
					</div>
					<div className="grid shrink-0 gap-3 pt-3">
						<WhatsNew />
						<ProfileMenu />
					</div>
				</SidebarBase>

				<main className="flex min-w-0 flex-1 flex-col">
					<header className="flex h-16 shrink-0 items-center gap-2 px-3 lg:px-6">
						<SidebarToggler aria-label="Open sidebar" className="lg:hidden">
							<Icon name="ph--sidebar-simple" className="size-4.5" />
						</SidebarToggler>
						<h1 className="text-base font-medium text-title-foreground">
							Dashboard
						</h1>
					</header>
					<div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-3 pb-3 lg:px-6 lg:pb-6">
						<div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
							{["a", "b", "c", "d"].map((key) => (
								<span
									key={key}
									className="h-24 rounded-xl border border-border bg-background dark:bg-card"
								/>
							))}
						</div>
						<div className="grid min-h-60 flex-1 place-items-center rounded-xl border border-dashed border-border-strong/60 text-sm text-muted-foreground">
							Page content
						</div>
					</div>
				</main>
			</div>
		</SidebarProvider>
	);
};
