"use client";

import { Avatar } from "@/components/jk/avatar";
import { Button, buttonVariants } from "@/components/jk/button";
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
import { Tab, TabCount, TabList, TabPanel, Tabs } from "@/components/jk/tabs";
import { Tooltip, TooltipContent } from "@/components/jk/tooltip";
import { cx } from "@/lib/utils";

const apps = [
	{ label: "Home", icon: "ph--house" },
	{ label: "Projects", icon: "ph--folder", current: true },
	{ label: "Inbox", icon: "ph--tray" },
	{ label: "Calendar", icon: "ph--calendar-blank" },
	{ label: "Team", icon: "ph--users" },
];

const projects = [
	{ label: "Website redesign", color: "bg-title-foreground" },
	{
		label: "Mobile app",
		color: "bg-primary",
		current: true,
		pages: ["Issues", "Roadmap", "Releases", "Documents"],
	},
	{ label: "Billing API", color: "bg-muted-foreground" },
	{ label: "Design system", color: "bg-border-strong" },
];

const views = [
	{ label: "My issues", count: 12 },
	{ label: "Assigned to team", count: 31 },
	{ label: "Archived" },
];

const tabs = [
	{ id: "all", label: "All issues", count: 64 },
	{ id: "active", label: "Active", count: 18 },
	{ id: "backlog", label: "Backlog", count: 39 },
	{ id: "done", label: "Done" },
];

const rows = [
	"42%",
	"30%",
	"36%",
	"24%",
	"40%",
	"28%",
	"34%",
	"22%",
	"38%",
	"30%",
	"26%",
	"36%",
	"32%",
];

const railItem = cx(
	"grid size-10 place-items-center rounded-xl text-muted-foreground no-underline outline-none transition-colors",
	"hover:bg-foreground/5 hover:text-title-foreground focus-visible:ring-2 focus-visible:ring-ring",
	"aria-[current=true]:bg-background aria-[current=true]:text-title-foreground aria-[current=true]:shadow-xs aria-[current=true]:ring-1 aria-[current=true]:ring-border dark:aria-[current=true]:bg-card",
);

const navItem = cx(
	"flex h-8.5 items-center gap-2.5 rounded-lg px-2.5 text-subtitle-foreground no-underline outline-none transition-colors",
	"hover:bg-foreground/5 hover:text-title-foreground focus-visible:ring-2 focus-visible:ring-ring",
);

const AccountMenu = () => (
	<Menu>
		<MenuTrigger
			aria-label="Account menu"
			className="mt-1.5 mb-1 rounded-full ring-2 ring-background"
		>
			<Avatar size="sm" text="JK" className="bg-foreground/10 text-xs" />
		</MenuTrigger>
		<MenuContent popover={{ placement: "right bottom" }} className="w-60">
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

/** Le rail n'a que des icônes : chaque destination montre son nom au survol. */
const Rail = () => (
	<nav
		aria-label="Apps"
		className="flex w-16 shrink-0 flex-col items-center gap-1 py-1"
	>
		<span
			aria-hidden="true"
			className="mb-2.5 grid size-8.5 place-items-center rounded-lg bg-title-foreground text-[13px] font-semibold text-background"
		>
			A
		</span>
		{apps.map((app) => (
			<Tooltip key={app.label} delay={0} closeDelay={0}>
				<Link
					href="#"
					aria-label={app.label}
					aria-current={app.current ? "true" : undefined}
					className={railItem}
				>
					<Icon name={app.icon} className="size-4.5" />
				</Link>
				<TooltipContent placement="right" offset={8} inverse>
					{app.label}
				</TooltipContent>
			</Tooltip>
		))}
		<Tooltip delay={0} closeDelay={0}>
			<Link href="#" aria-label="Settings" className={cx(railItem, "mt-auto")}>
				<Icon name="ph--gear" className="size-4.5" />
			</Link>
			<TooltipContent placement="right" offset={8} inverse>
				Settings
			</TooltipContent>
		</Tooltip>
		<AccountMenu />
	</nav>
);

const ProjectsSidebar = () => (
	<section
		aria-label="Projects"
		className="flex w-59 shrink-0 flex-col gap-0.5 py-1 pr-3.5 pl-1"
	>
		<div className="flex h-11 items-center pr-1 pl-2">
			<span className="text-[15px] font-semibold text-title-foreground">
				Projects
			</span>
			<Tooltip delay={0} closeDelay={0}>
				<Button
					variant="outline"
					size="icon-xs"
					aria-label="New project"
					className="ml-auto"
				>
					<Icon name="ph--plus" size="xs" />
				</Button>
				<TooltipContent placement="bottom" offset={6} inverse>
					New project
				</TooltipContent>
			</Tooltip>
		</div>
		<SearchField aria-label="Filter projects" className="mt-1.5 mb-2">
			<SearchInput placeholder="Filter" groupClass="h-8.5" />
		</SearchField>
		{projects.map((project) => (
			<div key={project.label} className="grid gap-0.5">
				<Link
					href="#"
					className={cx(
						navItem,
						project.current &&
							"bg-background font-medium text-title-foreground shadow-xs ring-1 ring-border dark:bg-card",
					)}
				>
					<span
						aria-hidden="true"
						className={cx("mx-1 size-2 shrink-0 rounded-[3px]", project.color)}
					/>
					<span className="truncate">{project.label}</span>
					{project.pages ? (
						<Icon
							name="ph--caret-down"
							size="xs"
							className="ml-auto text-muted-foreground"
						/>
					) : null}
				</Link>
				{project.pages ? (
					<ul className="ml-4.5 grid border-l border-border">
						{project.pages.map((page, index) => (
							<li key={page}>
								<Link
									href="#"
									aria-current={index === 0 ? "page" : undefined}
									className="-ml-px flex h-8 items-center border-l border-transparent pl-4 text-subtitle-foreground no-underline outline-none hover:text-title-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:border-title-foreground aria-[current=page]:font-medium aria-[current=page]:text-title-foreground"
								>
									{page}
								</Link>
							</li>
						))}
					</ul>
				) : null}
			</div>
		))}
		<p className="px-2.5 pt-4.5 pb-1.5 text-xs text-muted-foreground">Views</p>
		{views.map((view) => (
			<Link key={view.label} href="#" className={navItem}>
				{view.label}
				{view.count ? (
					<span className="ml-auto text-xs text-muted-foreground tabular-nums">
						{view.count}
					</span>
				) : null}
			</Link>
		))}
	</section>
);

/** Barre de filtres réelle, liste en squelette : elle remplit toute la hauteur. */
const IssuesPanel = () => (
	<div className="flex min-h-0 flex-1 flex-col gap-3.5 px-4 pt-3.5 pb-4 lg:px-5">
		<div className="flex items-center gap-2">
			<SearchField aria-label="Search issues" className="w-55 max-w-[50%]">
				<SearchInput placeholder="Search issues" groupClass="h-8" size="sm" />
			</SearchField>
			<Button variant="outline" size="xs" className="h-8">
				<Icon name="ph--funnel-simple" />
				Filter
			</Button>
			<Menu>
				<MenuTrigger
					aria-label="Display options"
					className={buttonVariants({
						variant: "outline",
						size: "xs",
						className: "ml-auto h-8",
					})}
				>
					<Icon name="ph--sliders-horizontal" />
					Display
					<Icon
						name="ph--caret-down"
						size="xs"
						className="text-muted-foreground"
					/>
				</MenuTrigger>
				<MenuContent
					popover={{ placement: "bottom end" }}
					selectionMode="single"
					defaultSelectedKeys={["list"]}
					className="w-48"
				>
					<MenuItem id="list">
						<MenuLabel>List</MenuLabel>
					</MenuItem>
					<MenuItem id="board">
						<MenuLabel>Board</MenuLabel>
					</MenuItem>
					<MenuItem id="timeline">
						<MenuLabel>Timeline</MenuLabel>
					</MenuItem>
				</MenuContent>
			</Menu>
		</div>
		<div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-border-card">
			<div className="flex h-10 shrink-0 items-center gap-4 border-b border-border-card bg-muted/50 px-4">
				<span className="size-4 rounded-[5px] bg-foreground/10" />
				<span className="h-2 w-15 rounded-md bg-foreground/10" />
				<span className="ml-auto h-2 w-15 rounded-md bg-foreground/10" />
			</div>
			<div className="flex-1 overflow-y-auto">
				{rows.map((width, index) => (
					<div
						// biome-ignore lint/suspicious/noArrayIndexKey: lignes de squelette sans identité
						key={index}
						className="flex h-13 items-center gap-4 border-b border-border-card px-4 last:border-0"
					>
						<span className="size-4 shrink-0 rounded-[5px] bg-foreground/6" />
						<span className="h-2.5 w-11 shrink-0 rounded-md bg-foreground/6" />
						<span
							className="h-2.5 rounded-md bg-foreground/10"
							style={{ width }}
						/>
						<span className="ml-auto hidden h-5.5 w-16 rounded-full bg-foreground/6 sm:block" />
						<span className="size-6.5 shrink-0 rounded-full bg-foreground/6" />
					</div>
				))}
			</div>
		</div>
	</div>
);

export const Shell02 = () => {
	return (
		<SidebarProvider>
			<div className="flex h-dvh bg-muted text-sm text-foreground dark:bg-background">
				<SidebarOverlayElement className="invisible opacity-0 transition-[opacity,visibility] duration-200 data-[state=open]:visible data-[state=open]:opacity-100 lg:hidden" />
				<SidebarBase
					aria-label="Navigation"
					className="fixed inset-y-0 left-0 z-50 flex -translate-x-full bg-muted py-3 transition-transform duration-200 ease-out data-[state=open]:translate-x-0 lg:static lg:z-auto lg:translate-x-0 dark:bg-background"
				>
					<Rail />
					<ProjectsSidebar />
				</SidebarBase>

				<div className="min-w-0 flex-1 p-2 lg:py-3 lg:pr-3 lg:pl-0">
					<section
						aria-label="Page content"
						className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-xs dark:bg-card"
					>
						<Tabs className="min-h-0 flex-1 gap-0">
							<header className="shrink-0 border-b border-border pr-4 pl-3 lg:pl-5">
								<div className="flex h-14 items-center gap-2">
									<SidebarToggler
										aria-label="Open navigation"
										className="lg:hidden"
									>
										<Icon name="ph--sidebar-simple" className="size-4.5" />
									</SidebarToggler>
									<nav aria-label="Breadcrumb">
										<ol className="flex items-center gap-2 text-muted-foreground">
											<li className="hidden sm:block">
												<Link
													href="#"
													className="text-muted-foreground no-underline hover:text-title-foreground"
												>
													Projects
												</Link>
											</li>
											<li aria-hidden="true" className="hidden sm:block">
												/
											</li>
											<li>
												<Link
													href="#"
													className="text-muted-foreground no-underline hover:text-title-foreground"
												>
													Mobile app
												</Link>
											</li>
											<li aria-hidden="true">/</li>
											<li aria-current="page" className="text-title-foreground">
												Issues
											</li>
										</ol>
									</nav>
									<Button
										variant="outline"
										size="sm"
										className="ml-auto hidden sm:inline-flex"
									>
										Share
									</Button>
									<Button size="sm" className="ml-auto sm:ml-0">
										<Icon name="ph--plus" />
										New issue
									</Button>
								</div>
								<TabList
									aria-label="Issue views"
									className="-mb-px overflow-x-auto border-b-0"
								>
									{tabs.map((tab) => (
										<Tab key={tab.id} id={tab.id}>
											{tab.label}
											{tab.count ? <TabCount>{tab.count}</TabCount> : null}
										</Tab>
									))}
								</TabList>
							</header>
							{tabs.map((tab) => (
								<TabPanel
									key={tab.id}
									id={tab.id}
									className="flex min-h-0 flex-1 flex-col rounded-none"
								>
									<IssuesPanel />
								</TabPanel>
							))}
						</Tabs>
					</section>
				</div>
			</div>
		</SidebarProvider>
	);
};
