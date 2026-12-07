"use client";

import { Avatar } from "@/components/jk/avatar";
import { Button } from "@/components/jk/button";
import { Icon } from "@/components/jk/icon";
import {
	Input,
	InputGroup,
	InputLeading,
	InputTrailing,
} from "@/components/jk/input";
import { Kbd } from "@/components/jk/keyboard";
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
import { SearchField } from "@/components/jk/search-field";
import {
	SidebarBase,
	SidebarOverlayElement,
	SidebarProvider,
	SidebarToggler,
} from "@/components/jk/sidebar";
import { cx } from "@/lib/utils";

const mailboxes = [
	{ label: "Inbox", icon: "ph--tray", count: 24, current: true },
	{ label: "Starred", icon: "ph--star" },
	{ label: "Sent", icon: "ph--paper-plane-tilt" },
	{ label: "Drafts", icon: "ph--file", count: 3 },
	{ label: "Archive", icon: "ph--archive" },
];

const labels = [
	{ label: "Clients", color: "bg-primary", count: 8 },
	{ label: "Invoices", color: "bg-primary/50" },
	{ label: "Team", color: "bg-muted-foreground" },
];

const navItem = cx(
	"flex h-9 items-center gap-3 rounded-lg px-2.5 text-subtitle-foreground no-underline outline-none transition-colors",
	"hover:bg-foreground/5 hover:text-title-foreground focus-visible:ring-2 focus-visible:ring-ring",
	"aria-[current=page]:bg-background aria-[current=page]:text-title-foreground aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-border dark:aria-[current=page]:bg-card",
);

const Count = ({ value }: { value: number }) => (
	<span className="ml-auto grid h-5.5 min-w-6.5 place-items-center rounded-md border border-border bg-background px-1.5 text-xs text-subtitle-foreground tabular-nums dark:bg-card">
		{value}
	</span>
);

const WorkspaceMenu = () => (
	<Menu>
		<MenuTrigger
			aria-label="Switch workspace"
			className="flex w-full items-center gap-2.5 rounded-lg p-1 text-left hover:bg-foreground/5"
		>
			<span className="grid size-7.5 shrink-0 place-items-center rounded-lg bg-title-foreground text-[13px] font-semibold text-background">
				A
			</span>
			<span className="font-semibold text-title-foreground">Acme</span>
			<Icon
				name="ph--caret-up-down"
				className="ml-auto text-muted-foreground"
			/>
		</MenuTrigger>
		<MenuContent popover={{ placement: "bottom start" }} className="w-60">
			<MenuHeader separator>Accounts</MenuHeader>
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--buildings" />
				</MenuIcon>
				<MenuLabel>Acme</MenuLabel>
			</MenuItem>
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--user" />
				</MenuIcon>
				<MenuLabel>Personal</MenuLabel>
			</MenuItem>
			<MenuSeparator />
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--plus" />
				</MenuIcon>
				<MenuLabel>Add account</MenuLabel>
			</MenuItem>
		</MenuContent>
	</Menu>
);

const UserMenu = () => (
	<Menu>
		<MenuTrigger
			aria-label="Account menu"
			className="flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left hover:bg-foreground/5"
		>
			<Avatar
				size="sm"
				text="JK"
				className="shrink-0 bg-foreground/10 text-xs"
			/>
			<span className="grid min-w-0 leading-snug">
				<span className="truncate font-medium text-title-foreground">
					Johnkat
				</span>
				<span className="truncate text-xs text-muted-foreground">
					john@acme.com
				</span>
			</span>
			<Icon
				name="ph--caret-up-down"
				className="ml-auto text-muted-foreground"
			/>
		</MenuTrigger>
		<MenuContent popover={{ placement: "top start" }} className="w-60">
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--user" />
				</MenuIcon>
				<MenuLabel>Profile</MenuLabel>
			</MenuItem>
			<MenuItem>
				<MenuIcon>
					<Icon name="ph--gear" />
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

const MailSidebar = () => (
	<>
		<SidebarOverlayElement className="invisible opacity-0 transition-[opacity,visibility] duration-200 data-[state=open]:visible data-[state=open]:opacity-100 lg:hidden" />
		<SidebarBase
			aria-label="Mail"
			className="fixed inset-y-0 left-0 z-50 flex w-72 -translate-x-full flex-col gap-0.5 bg-muted px-3 py-3 transition-transform duration-200 ease-out data-[state=open]:translate-x-0 lg:static lg:z-auto lg:w-64 lg:translate-x-0 lg:py-4 dark:bg-background"
		>
			<WorkspaceMenu />
			<Button className="mt-2.5">
				<Icon name="ph--plus" />
				New message
			</Button>
			<SearchField aria-label="Search mail" className="mt-2 mb-1">
				<InputGroup className="h-9">
					<InputLeading absolute>
						<Icon
							name="ph--magnifying-glass"
							className="text-muted-foreground"
						/>
					</InputLeading>
					<Input
						variant="unstyled"
						placeholder="Search"
						className="ps-9 pe-12"
					/>
					<InputTrailing absolute className="[--right-space:6px]">
						<Kbd size="sm">⌘K</Kbd>
					</InputTrailing>
				</InputGroup>
			</SearchField>

			<nav aria-label="Mailboxes" className="grid gap-0.5">
				<p className="px-2.5 pt-4 pb-1.5 text-xs text-muted-foreground">
					Mailboxes
				</p>
				{mailboxes.map((box) => (
					<Link
						key={box.label}
						href="#"
						aria-current={box.current ? "page" : undefined}
						className={navItem}
					>
						<Icon
							name={box.icon}
							className={cx(
								"size-4.5 shrink-0",
								box.current ? "text-title-foreground" : "text-muted-foreground",
							)}
						/>
						{box.label}
						{box.count ? <Count value={box.count} /> : null}
					</Link>
				))}
			</nav>
			<nav aria-label="Labels" className="grid gap-0.5">
				<p className="px-2.5 pt-4 pb-1.5 text-xs text-muted-foreground">
					Labels
				</p>
				{labels.map((label) => (
					<Link key={label.label} href="#" className={navItem}>
						<span
							aria-hidden="true"
							className={cx("mx-1.25 size-2 rounded-full", label.color)}
						/>
						{label.label}
						{label.count ? <Count value={label.count} /> : null}
					</Link>
				))}
			</nav>

			<div className="mt-auto border-t border-border pt-2">
				<UserMenu />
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

export const Sidebar04 = () => {
	return (
		<SidebarProvider>
			<div className="flex h-dvh bg-muted text-sm text-foreground dark:bg-background">
				<MailSidebar />
				<div className="min-w-0 flex-1 p-2 lg:py-3 lg:pr-3 lg:pl-0">
					<section
						aria-label="Page content"
						className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-xs dark:bg-card"
					>
						<header className="flex h-15 shrink-0 items-center gap-2 border-b border-border pr-4 pl-3 lg:pl-5">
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
											Acme
										</Link>
									</li>
									<li aria-hidden="true">/</li>
									<li aria-current="page" className="text-title-foreground">
										Inbox
									</li>
								</ol>
							</nav>
						</header>
						<PageBody />
					</section>
				</div>
			</div>
		</SidebarProvider>
	);
};
