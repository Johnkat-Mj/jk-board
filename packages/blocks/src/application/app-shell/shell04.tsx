"use client";

import { useState } from "react";
import { ToggleButton, ToggleButtonGroup } from "react-aria-components";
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

type Chapter = {
	id: string;
	label: string;
	title: string;
	/** Minutes depuis minuit. */
	start: number;
	end: number;
};

const now = 16 * 60 + 32;

const chapters: Chapter[] = [
	{
		id: "grading",
		label: "Grading",
		title: "Grade assignments",
		start: 540,
		end: 660,
	},
	{
		id: "recording",
		label: "Recording",
		title: "Record module 5",
		start: 660,
		end: 800,
	},
	{
		id: "fix",
		label: "Module 4 fix",
		title: "Module 4 fix",
		start: 800,
		end: 910,
	},
	{
		id: "inbox",
		label: "Inbox",
		title: "Student inbox",
		start: 910,
		end: 1020,
	},
	{
		id: "office",
		label: "Office hours",
		title: "Framer office hours",
		start: 1020,
		end: 1110,
	},
];

/** 990 minutes depuis minuit : « 4:30 PM ». */
const clock = (minutes: number) => {
	const hour = Math.floor(minutes / 60);
	const minute = String(minutes % 60).padStart(2, "0");
	return `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
};

const describe = ({ start, end }: Chapter) => {
	const wait = start - now;
	return wait > 0 && wait < 60
		? `Starts in ${wait} min`
		: `${clock(start)} – ${clock(end)}`;
};

/** Part deja passee d'un chapitre, de 0 a 1. */
const played = ({ start, end }: Chapter) =>
	Math.min(1, Math.max(0, (now - start) / (end - start)));

/** La journee comme un lecteur video : chaque creneau est un chapitre. */
const DayPlayer = () => {
	const [selected, setSelected] = useState("office");
	const chapter = chapters.find((c) => c.id === selected) ?? chapters[0];
	return (
		<section
			aria-label="Your day"
			className="flex min-w-0 flex-1 items-center gap-3"
		>
			<Button
				size="icon"
				aria-label={`Start: ${chapter.title}`}
				className="shrink-0 rounded-full bg-title-foreground text-background hover:bg-title-foreground/85"
			>
				<Icon name="ph--play-fill" />
			</Button>
			<div className="min-w-0 flex-1 lg:flex lg:items-center lg:gap-6">
				<p
					aria-live="polite"
					className="flex items-baseline gap-2 lg:block lg:w-42 lg:shrink-0"
				>
					<span className="block truncate text-sm/5 font-medium text-title-foreground">
						{chapter.title}
					</span>
					<span className="block shrink-0 text-[0.8125rem]/4 text-muted-foreground tabular-nums max-sm:sr-only">
						{describe(chapter)}
					</span>
				</p>
				<ToggleButtonGroup
					aria-label="Today’s schedule"
					selectionMode="single"
					disallowEmptySelection
					selectedKeys={[selected]}
					onSelectionChange={([key]) => setSelected(String(key))}
					className="flex min-w-0 flex-1 gap-0.75"
				>
					{chapters.map((c) => {
						const progress = played(c);
						return (
							<ToggleButton
								key={c.id}
								id={c.id}
								aria-label={`${c.title}, ${clock(c.start)} to ${clock(c.end)}`}
								style={{ flexGrow: c.end - c.start }}
								className="group flex min-w-0 basis-0 cursor-pointer flex-col justify-center gap-1.5 rounded-md outline-none max-lg:h-4 lg:h-11 data-focus-visible:ring-3 data-focus-visible:ring-ring/40"
							>
								<span className="truncate text-left text-xs text-muted-foreground transition-colors duration-150 group-hover:text-title-foreground group-data-selected:font-medium group-data-selected:text-title-foreground max-lg:hidden">
									{c.label}
								</span>
								<span className="relative block h-1 w-full rounded-full bg-border-strong">
									<span
										className="absolute inset-y-0 left-0 rounded-full bg-primary"
										style={{ width: `${progress * 100}%` }}
									/>
									{progress > 0 && progress < 1 ? (
										<span
											className="absolute top-1/2 size-3 -translate-1/2 rounded-full border-2 border-muted bg-primary dark:border-background"
											style={{ left: `${progress * 100}%` }}
										/>
									) : null}
								</span>
							</ToggleButton>
						);
					})}
				</ToggleButtonGroup>
				<span className="shrink-0 text-[0.8125rem] text-muted-foreground tabular-nums max-xl:hidden">
					<span className="sr-only">Current time: </span>
					{clock(now)}
				</span>
			</div>
		</section>
	);
};

const UserMenu = () => (
	<Menu>
		<MenuTrigger
			aria-label="Open account menu"
			className="grid size-9 shrink-0 place-items-center rounded-full"
		>
			<Avatar size="sm" text="SA" className="bg-foreground/10 text-xs" />
		</MenuTrigger>
		<MenuContent popover={{ placement: "bottom end" }} className="min-w-56">
			<MenuHeader separator>
				<span className="block">Samuel Adeyemi</span>
				<span className="font-normal text-muted-foreground">
					samuel@lumen.academy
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
			"min-w-0 rounded-xl border border-border bg-card p-4 shadow-xs dark:bg-foreground/3",
			className,
		)}
	>
		<span className="block h-2.5 w-24 max-w-full rounded-md bg-foreground/10" />
		<span className="mt-3 block h-4 w-16 max-w-full rounded-md bg-foreground/6" />
	</div>
);

export const Shell04 = () => (
	<SidebarProvider>
		<div className="flex h-dvh bg-muted text-sm text-foreground dark:bg-background">
			<AppSidebar />
			<div className="flex min-w-0 flex-1 flex-col px-2 pb-2">
				<header className="flex h-14 shrink-0 items-center gap-2 px-1 sm:gap-4 lg:ps-2">
					<SidebarToggler aria-label="Open sidebar" className="lg:hidden">
						<Icon name="ph--sidebar-simple" className="size-4.5" />
					</SidebarToggler>
					<DayPlayer />
					<div className="ml-auto flex shrink-0 items-center sm:gap-1">
						<Button
							variant="ghost"
							size="icon"
							aria-label="Search"
							className="max-[23rem]:hidden"
						>
							<Icon name="ph--magnifying-glass" className="size-4.5" />
						</Button>
						<Button
							variant="ghost"
							size="icon"
							aria-label="Notifications"
							className="max-sm:hidden"
						>
							<Icon name="ph--bell" className="size-4.5" />
						</Button>
						<UserMenu />
					</div>
				</header>
				<main className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-xs dark:bg-card">
					<div className="flex-1 overflow-y-auto">
						<div className="mx-auto grid max-w-360 gap-4 p-4 sm:gap-5 sm:p-7">
							<div className="flex flex-wrap items-center justify-between gap-3">
								<h1 className="text-2xl font-semibold tracking-tight text-title-foreground">
									Overview
								</h1>
								<Button>
									<Icon name="ph--plus" />
									New course
								</Button>
							</div>
							<div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
								<CardSlot className="h-30" />
								<CardSlot className="h-30" />
								<CardSlot className="h-30" />
								<CardSlot className="h-30" />
							</div>
							<div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_21rem]">
								<CardSlot className="h-90" />
								<CardSlot className="h-90" />
							</div>
							<CardSlot className="h-60" />
						</div>
					</div>
				</main>
			</div>
		</div>
	</SidebarProvider>
);
