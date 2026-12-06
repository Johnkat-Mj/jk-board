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
	SidebarResizer,
	SidebarToggler,
	useSidebarContext,
} from "@/components/jk/sidebar";
import { Tooltip, TooltipContent } from "@/components/jk/tooltip";
import { cx } from "@/lib/utils";

type NavItem = {
	label: string;
	icon: string;
	count?: number;
	current?: boolean;
};

const mainMenu: NavItem[] = [
	{ label: "Overview", icon: "ph--house", current: true },
	{ label: "Analytics", icon: "ph--chart-bar" },
	{ label: "Customers", icon: "ph--users", count: 248 },
	{ label: "Orders", icon: "ph--shopping-cart", count: 18 },
	{ label: "Products", icon: "ph--package" },
];

const general: NavItem[] = [
	{ label: "Reports", icon: "ph--file-text" },
	{ label: "Settings", icon: "ph--gear" },
	{ label: "Help center", icon: "ph--question" },
];

// Les classes `lg:group-data-resized/sidebar:*` ne s'appliquent que lorsque la
// sidebar est repliée en rail, sur desktop.

const WorkspaceMenu = () => {
	const { isResizedSidebar } = useSidebarContext();
	return (
		<Menu>
			<MenuTrigger
				aria-label="Switch workspace"
				className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg p-1 text-left hover:bg-foreground/5 lg:group-data-resized/sidebar:flex-none"
			>
				<span className="grid size-7.5 shrink-0 place-items-center rounded-lg bg-title-foreground text-[13px] font-semibold text-background">
					A
				</span>
				<span className="grid min-w-0 leading-tight lg:group-data-resized/sidebar:hidden">
					<span className="truncate font-semibold text-title-foreground">
						Acme
					</span>
					<span className="truncate text-xs text-muted-foreground">
						Workspace
					</span>
				</span>
				<Icon
					name="ph--caret-up-down"
					className="ml-auto text-muted-foreground lg:group-data-resized/sidebar:hidden"
				/>
			</MenuTrigger>
			<MenuContent
				popover={{
					placement: isResizedSidebar ? "right top" : "bottom start",
				}}
				className="w-60"
			>
				<MenuHeader separator>Workspaces</MenuHeader>
				<MenuItem>
					<MenuIcon>
						<span className="grid size-5 place-items-center rounded-md bg-title-foreground text-[10px] font-semibold text-background">
							A
						</span>
					</MenuIcon>
					<MenuLabel>Acme</MenuLabel>
				</MenuItem>
				<MenuItem>
					<MenuIcon>
						<span className="grid size-5 place-items-center rounded-md bg-muted text-[10px] font-semibold text-title-foreground">
							G
						</span>
					</MenuIcon>
					<MenuLabel>Globex</MenuLabel>
				</MenuItem>
				<MenuSeparator />
				<MenuItem>
					<MenuIcon>
						<Icon name="ph--plus" />
					</MenuIcon>
					<MenuLabel>Create workspace</MenuLabel>
				</MenuItem>
			</MenuContent>
		</Menu>
	);
};

const UserMenu = () => {
	const { isResizedSidebar } = useSidebarContext();
	return (
		<Menu>
			<MenuTrigger
				aria-label="Account menu"
				className="flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left hover:bg-foreground/5 lg:group-data-resized/sidebar:w-auto lg:group-data-resized/sidebar:p-1"
			>
				<Avatar
					size="sm"
					text="JK"
					className="shrink-0 bg-foreground/10 text-xs"
				/>
				<span className="grid min-w-0 leading-snug lg:group-data-resized/sidebar:hidden">
					<span className="truncate font-medium text-title-foreground">
						Johnkat
					</span>
					<span className="truncate text-xs text-muted-foreground">
						john@acme.com
					</span>
				</span>
				<Icon
					name="ph--caret-up-down"
					className="ml-auto text-muted-foreground lg:group-data-resized/sidebar:hidden"
				/>
			</MenuTrigger>
			<MenuContent
				popover={{
					placement: isResizedSidebar ? "right bottom" : "top start",
				}}
				className="w-60"
			>
				<MenuHeader separator>
					<span className="grid leading-snug">
						<span className="font-medium text-title-foreground">Johnkat</span>
						<span className="text-xs font-normal text-muted-foreground">
							john@acme.com
						</span>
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
						<Icon name="ph--credit-card" />
					</MenuIcon>
					<MenuLabel>Billing</MenuLabel>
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
};

/**
 * Repliée, la sidebar devient un rail d'icônes : chaque libellé passe alors
 * dans un tooltip. Dépliée, le tooltip est désactivé.
 */
const SidebarLink = ({ item }: { item: NavItem }) => {
	const { isResizedSidebar } = useSidebarContext();
	return (
		<Tooltip delay={0} closeDelay={0} isDisabled={!isResizedSidebar}>
			<Link
				href="#"
				aria-current={item.current ? "page" : undefined}
				aria-label={item.count ? `${item.label}, ${item.count}` : item.label}
				className={cx(
					"relative flex h-9 items-center gap-3 rounded-lg px-2.5 text-subtitle-foreground no-underline outline-none transition-colors",
					"hover:bg-foreground/5 hover:text-title-foreground focus-visible:ring-2 focus-visible:ring-ring",
					"aria-[current=page]:bg-background aria-[current=page]:text-title-foreground aria-[current=page]:shadow-xs aria-[current=page]:ring-1 aria-[current=page]:ring-border dark:aria-[current=page]:bg-card",
					"lg:group-data-resized/sidebar:size-10 lg:group-data-resized/sidebar:justify-center lg:group-data-resized/sidebar:px-0",
				)}
			>
				<Icon
					name={item.icon}
					className={cx(
						"size-4.5 shrink-0",
						item.current ? "text-title-foreground" : "text-muted-foreground",
					)}
				/>
				<span className="truncate lg:group-data-resized/sidebar:hidden">
					{item.label}
				</span>
				{item.count ? (
					<>
						<span className="ml-auto grid h-5.5 min-w-6.5 place-items-center rounded-md border border-border bg-background px-1.5 text-xs text-subtitle-foreground tabular-nums lg:group-data-resized/sidebar:hidden dark:bg-card">
							{item.count}
						</span>
						<span
							aria-hidden="true"
							className="absolute top-1.5 right-1.5 hidden size-1.5 rounded-full bg-title-foreground ring-2 ring-muted lg:group-data-resized/sidebar:block dark:ring-background"
						/>
					</>
				) : null}
			</Link>
			<TooltipContent placement="right" offset={8} inverse>
				{item.label}
				{item.count ? (
					<span className="ml-2 text-muted-foreground tabular-nums">
						{item.count}
					</span>
				) : null}
			</TooltipContent>
		</Tooltip>
	);
};

const NavSection = ({ title, items }: { title: string; items: NavItem[] }) => (
	<div className="grid gap-0.5">
		<p className="px-2.5 pt-4 pb-1.5 text-xs text-muted-foreground lg:group-data-resized/sidebar:sr-only">
			{title}
		</p>
		<span
			aria-hidden="true"
			className="mx-auto my-2 hidden h-px w-7 bg-border lg:group-data-resized/sidebar:block"
		/>
		{items.map((item) => (
			<SidebarLink key={item.label} item={item} />
		))}
	</div>
);

const AppSidebar = () => {
	const { isResizedSidebar } = useSidebarContext();
	const toggleLabel = isResizedSidebar ? "Expand sidebar" : "Collapse sidebar";
	return (
		<>
			<SidebarOverlayElement className="invisible opacity-0 transition-[opacity,visibility] duration-200 data-[state=open]:visible data-[state=open]:opacity-100 lg:hidden" />
			<SidebarBase
				aria-label="Acme"
				className={cx(
					"group/sidebar fixed inset-y-0 left-0 z-50 flex w-72 -translate-x-full flex-col gap-0.5 bg-muted px-3 py-3 transition-[translate,width] duration-200 ease-out data-[state=open]:translate-x-0 dark:bg-background",
					"lg:static lg:z-auto lg:w-64 lg:translate-x-0 lg:py-4 lg:data-resized:w-18 lg:data-resized:items-center",
				)}
			>
				<div className="flex items-center gap-1 lg:group-data-resized/sidebar:flex-col lg:group-data-resized/sidebar:gap-2">
					<WorkspaceMenu />
					<Tooltip delay={0} closeDelay={0}>
						<SidebarResizer
							aria-label={toggleLabel}
							className="hidden text-muted-foreground lg:inline-flex"
						>
							<Icon name="ph--sidebar-simple" className="size-4.5" />
						</SidebarResizer>
						<TooltipContent placement="right" offset={8} inverse>
							{toggleLabel}
						</TooltipContent>
					</Tooltip>
				</div>

				<SearchField
					aria-label="Search"
					className="mt-2.5 mb-1 lg:group-data-resized/sidebar:hidden"
				>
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
				<Tooltip delay={0} closeDelay={0}>
					<SidebarResizer
						aria-label="Search"
						variant="outline"
						className="mt-1 hidden size-10 text-muted-foreground lg:group-data-resized/sidebar:inline-flex"
					>
						<Icon name="ph--magnifying-glass" className="size-4.5" />
					</SidebarResizer>
					<TooltipContent placement="right" offset={8} inverse>
						Search <span className="ml-1 text-muted-foreground">⌘K</span>
					</TooltipContent>
				</Tooltip>

				<nav aria-label="Main" className="grid gap-1">
					<NavSection title="Main menu" items={mainMenu} />
					<NavSection title="General" items={general} />
				</nav>

				<div className="mt-auto border-t border-border pt-2 lg:group-data-resized/sidebar:border-0">
					<UserMenu />
				</div>
			</SidebarBase>
		</>
	);
};

/** Une carte à double cadre : un en-tête sur le fond, le contenu sur une feuille. */
const ShellCard = ({
	label,
	className,
}: {
	label: string;
	className: string;
}) => (
	<div className="flex min-w-0 flex-col rounded-2xl border border-border-card bg-muted/50 p-1">
		<div className="flex h-8 items-center px-3 pb-1">
			<span
				className="h-2.5 rounded-md bg-foreground/10"
				style={{ width: label }}
			/>
		</div>
		<div
			className={cx(
				"rounded-xl border border-border-card bg-background shadow-xs",
				className,
			)}
		/>
	</div>
);

export const Shell01 = () => {
	return (
		<SidebarProvider>
			<div className="flex h-dvh bg-muted text-sm text-foreground dark:bg-background">
				<AppSidebar />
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
										Overview
									</li>
								</ol>
							</nav>
							<Button
								variant="ghost"
								size="icon-sm"
								aria-label="Notifications"
								className="ml-auto"
							>
								<Icon name="ph--bell" className="size-4.5" />
							</Button>
							<Button
								variant="outline"
								size="sm"
								className="hidden sm:inline-flex"
							>
								<Icon name="ph--export" />
								Export
							</Button>
						</header>

						<div className="flex-1 overflow-y-auto">
							<div className="grid gap-3.5 px-4 py-5 sm:px-6">
								<div className="mb-1 flex items-end gap-3">
									<div className="grid gap-2.5">
										<span className="h-5 w-60 max-w-full rounded-md bg-foreground/6" />
										<span className="h-3 w-85 max-w-full rounded-md bg-foreground/6" />
									</div>
									<span className="ml-auto hidden h-9 w-33 rounded-lg bg-foreground/6 sm:block" />
								</div>
								<div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
									<ShellCard label="80px" className="h-23" />
									<ShellCard label="64px" className="h-23" />
									<ShellCard label="88px" className="h-23" />
									<ShellCard label="72px" className="h-23" />
								</div>
								<div className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_316px]">
									<ShellCard label="90px" className="h-70" />
									<ShellCard label="110px" className="h-70" />
								</div>
								<ShellCard label="120px" className="h-45" />
							</div>
						</div>
					</section>
				</div>
			</div>
		</SidebarProvider>
	);
};
