import { useState } from "react";
import { Button as RACButton } from "react-aria-components/Button";
import { Disclosure, DisclosurePanel } from "react-aria-components/Disclosure";
import { Header } from "react-aria-components/Header";
import { Avatar } from "@/components/jk/avatar";
import { Badge } from "@/components/jk/badge";
import { Button } from "@/components/jk/button";
import { Icon } from "@/components/jk/icon";
import { Link } from "@/components/jk/link";
import {
	Menu,
	MenuContent,
	MenuDescription,
	MenuHeader,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuSection,
	MenuSeparator,
	MenuShortcut,
	MenuTrigger,
} from "@/components/jk/menu";
import { ProgressBar, ProgressBarTrack } from "@/components/jk/progress-bar";
import {
	SidebarBase,
	SidebarOverlayElement,
	SidebarProvider,
	SidebarToggler,
	useSidebarContext,
} from "@/components/jk/sidebar";
import { Tooltip, TooltipContent } from "@/components/jk/tooltip";
import { cx } from "@/lib/utils";

const teams = [
	{
		name: "Northlight",
		plan: "Team",
		seats: 5,
		role: "Owner",
		icon: "ph--lightning",
	},
	{
		name: "Atelier Nord",
		plan: "Starter",
		seats: 1,
		role: "Admin",
		icon: "ph--compass-tool",
	},
	{
		name: "Studio Lumen",
		plan: "Team",
		seats: 12,
		role: "Member",
		icon: "ph--sun-dim",
	},
];

const nav = [
	{ icon: "ph--squares-four", label: "Overview", active: true },
	{ icon: "ph--tray", label: "Inbox", count: 4 },
	{ icon: "ph--receipt", label: "Invoices" },
	{ icon: "ph--users", label: "Clients" },
	{ icon: "ph--chart-line-up", label: "Reports" },
];

const projects = [
	{ label: "Brand system", tone: "bg-primary" },
	{ label: "Partner portal", tone: "bg-success" },
	{ label: "Field app", tone: "bg-warning" },
];

const user = {
	name: "Ines Laurent",
	email: "ines@northlight.test",
	initials: "IL",
	plan: "Pro",
};
const seats = { used: 5, total: 10 };

const seatLabel = (count: number) =>
	`${count} ${count === 1 ? "seat" : "seats"}`;

const setTheme = (mode: "light" | "dark" | "system") => {
	const dark =
		mode === "dark" ||
		(mode === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
	document.documentElement.classList.toggle("dark", dark);
	try {
		localStorage.setItem("theme", mode);
	} catch {}
};

const TeamSwitcher = () => {
	const [current, setCurrent] = useState(0);
	const team = teams[current] ?? teams[0];
	if (!team) return null;
	return (
		<Menu>
			<MenuTrigger
				aria-label="Switch team"
				className={cx(
					"flex min-w-0 w-full items-center gap-2.5 rounded-ui p-1.5 text-start ring-1 ring-border transition-colors hover:bg-muted",
					"group-data-[resized=true]/sidebar:justify-center group-data-[resized=true]/sidebar:ring-0",
				)}
			>
				<span className="flex size-8 shrink-0 items-center justify-center rounded-[calc(var(--radius-ui)-2px)] bg-primary text-primary-foreground">
					<Icon name={team.icon} />
				</span>
				<span
					className={cx(
						"flex min-w-0 flex-1 flex-col",
						"group-data-[resized=true]/sidebar:hidden",
					)}
				>
					<span className="truncate font-semibold text-title-foreground">
						{team.name}
					</span>
					<span className="truncate text-xs text-muted-foreground">
						{team.plan} · {seatLabel(team.seats)}
					</span>
				</span>
				<Icon
					name="ph--caret-up-down"
					size="xs"
					className={cx(
						"text-muted-foreground",
						"group-data-[resized=true]/sidebar:hidden",
					)}
				/>
			</MenuTrigger>
			<MenuContent
				popover={{ placement: "bottom start" }}
				className="z-60 w-60"
			>
				<MenuHeader separator>
					<span className="flex items-center justify-between px-2 pt-1.5 pb-1">
						<span className="font-mono text-[11px] tracking-[.06em] text-muted-foreground uppercase">
							Your teams
						</span>
						<span className="font-mono text-[11px] text-muted-foreground">
							{teams.length}
						</span>
					</span>
				</MenuHeader>
				<MenuSection>
					{teams.map((item, index) => (
						<MenuItem
							key={item.name}
							onAction={() => setCurrent(index)}
							textValue={item.name}
						>
							<MenuIcon aria-hidden="true">
								<span
									className={cx(
										"flex size-7 items-center justify-center rounded-[calc(var(--radius-ui)-2px)]",
										current === index
											? "bg-primary text-primary-foreground"
											: "bg-muted text-title-foreground",
									)}
								>
									<Icon name={item.icon} />
								</span>
							</MenuIcon>
							<MenuLabel>{item.name}</MenuLabel>
							<MenuDescription className="text-xs">
								{item.plan} · {seatLabel(item.seats)} · {item.role}
							</MenuDescription>
						</MenuItem>
					))}
				</MenuSection>
				<MenuSeparator />
				{[
					["ph--gear-six", "Team settings"],
					["ph--user-plus", "Invite members"],
					["ph--plus-circle", "Create a team"],
				].map(([icon, label]) => (
					<MenuItem key={label}>
						<MenuIcon aria-hidden="true">
							<Icon name={icon as string} />
						</MenuIcon>
						<MenuLabel>{label}</MenuLabel>
					</MenuItem>
				))}
			</MenuContent>
		</Menu>
	);
};

const AccountMenu = () => {
	const [status, setStatus] = useState<"available" | "dnd">("available");
	const [theme, setThemeState] = useState<"light" | "dark" | "system">("light");
	return (
		<Menu>
			<MenuTrigger
				aria-label="Account menu"
				className={cx(
					"flex w-full items-center gap-2.5 rounded-ui p-1.5 text-start transition-colors hover:bg-muted",
					"group-data-[resized=true]/sidebar:justify-center",
				)}
			>
				<span className="relative shrink-0">
					<Avatar
						className="bg-primary/10 text-primary"
						size="sm"
						text={user.initials}
					/>
					<span
						className={cx(
							"absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full ring-2 ring-background",
							status === "available" ? "bg-success" : "bg-warning",
						)}
					/>
				</span>
				<span
					className={cx(
						"flex min-w-0 flex-1 flex-col",
						"group-data-[resized=true]/sidebar:hidden",
					)}
				>
					<span className="truncate font-medium text-title-foreground">
						{user.name}
					</span>
					<span className="truncate text-xs text-muted-foreground">
						{status === "available" ? "Available" : "Do not disturb"}
					</span>
				</span>
				<Icon
					name="ph--caret-up-down"
					size="xs"
					className={cx(
						"text-muted-foreground",
						"group-data-[resized=true]/sidebar:hidden",
					)}
				/>
			</MenuTrigger>
			<MenuContent popover={{ placement: "top start" }} className="z-60 w-60">
				<MenuHeader separator>
					<span className="flex items-center gap-2.5 px-2 pt-2 pb-2">
						<Avatar
							className="bg-primary/10 text-primary"
							text={user.initials}
						/>
						<span className="flex min-w-0 flex-1 flex-col">
							<span className="flex items-center gap-1.5">
								<span className="truncate font-medium text-title-foreground">
									{user.name}
								</span>
								<span className="rounded-sm bg-primary/10 px-1 font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">
									{user.plan}
								</span>
							</span>
							<span className="truncate text-xs font-normal text-muted-foreground">
								{user.email}
							</span>
						</span>
					</span>
				</MenuHeader>
				<MenuSection>
					{(
						[
							["available", "Available", "bg-success"],
							["dnd", "Do not disturb", "bg-warning"],
						] as const
					).map(([key, label, tone]) => (
						<MenuItem key={key} onAction={() => setStatus(key)}>
							<MenuIcon aria-hidden="true">
								<span className={cx("size-2 rounded-full", tone)} />
							</MenuIcon>
							<MenuLabel>{label}</MenuLabel>
						</MenuItem>
					))}
				</MenuSection>
				<MenuSeparator />
				{/*
				 * Le theme est une section du menu (selection simple), et non un groupe
				 * de boutons pose dans le menu : un element qui n'est pas un item casse
				 * la collection du Menu et masque tout ce qui le suit.
				 */}
				<MenuSection
					aria-label="Theme"
					selectionMode="single"
					selectedKeys={[theme]}
					onSelectionChange={(keys) => {
						const mode = [...keys][0] as
							| "light"
							| "dark"
							| "system"
							| undefined;
						if (mode) {
							setThemeState(mode);
							setTheme(mode);
						}
					}}
					disallowEmptySelection
					className="flex items-center gap-0 px-2 py-1"
				>
					<Header className="me-auto text-sm text-foreground">Theme</Header>
					{(
						[
							["light", "ph--sun", "Light"],
							["dark", "ph--moon", "Dark"],
							["system", "ph--desktop", "System"],
						] as const
					).map(([mode, icon, label]) => (
						<MenuItem
							key={mode}
							id={mode}
							textValue={label}
							aria-label={label}
							indicator="none"
							shouldCloseOnSelect={false}
							style={{ minHeight: 0, padding: 2 }}
							className="size-7 rounded-none bg-muted first-of-type:rounded-s-ui last-of-type:rounded-e-ui data-focused:bg-muted data-hovered:bg-muted"
						>
							{({ isSelected, isFocusVisible }) => (
								<span
									className={cx(
										"flex size-6 items-center justify-center rounded-[calc(var(--radius-ui)-2px)] text-muted-foreground transition-colors",
										isSelected &&
											"bg-background text-title-foreground shadow-xs",
										isFocusVisible && "ring-2 ring-ring",
									)}
								>
									<Icon name={icon} size="xs" />
								</span>
							)}
						</MenuItem>
					))}
				</MenuSection>
				<MenuSeparator />
				{(
					[
						["ph--user", "Profile", "⌘P"],
						["ph--credit-card", "Billing", "⌘B"],
						["ph--gear-six", "Settings", "⌘,"],
						["ph--keyboard", "Keyboard shortcuts", "?"],
					] as const
				).map(([icon, label, keys]) => (
					<MenuItem key={label}>
						<MenuIcon aria-hidden="true">
							<Icon name={icon} />
						</MenuIcon>
						<MenuLabel>{label}</MenuLabel>
						<MenuShortcut>{keys}</MenuShortcut>
					</MenuItem>
				))}
				<MenuSeparator />
				<MenuItem>
					<MenuIcon aria-hidden="true">
						<Icon name="ph--arrows-left-right" />
					</MenuIcon>
					<MenuLabel>Switch account</MenuLabel>
				</MenuItem>
				<MenuItem variant="destructive">
					<MenuIcon aria-hidden="true">
						<Icon name="ph--sign-out" className="text-current" />
					</MenuIcon>
					<MenuLabel>Sign out</MenuLabel>
				</MenuItem>
			</MenuContent>
		</Menu>
	);
};

const Content = () => {
	const { isResizedSidebar } = useSidebarContext();
	return (
		<div
			data-resized={isResizedSidebar ? "true" : undefined}
			className="flex min-h-dvh flex-col transition-[padding] duration-200 ease-linear md:ps-64 md:data-[resized=true]:ps-17"
		>
			<header className="sticky top-0 z-30 flex h-13 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur sm:px-6">
				<SidebarToggler aria-label="Open navigation" className="md:hidden">
					<Icon name="ph--list" />
				</SidebarToggler>
				<nav
					aria-label="Breadcrumb"
					className="flex min-w-0 items-center gap-1.5"
				>
					<span className="text-muted-foreground">Northlight</span>
					<span className="text-border-strong" aria-hidden="true">
						/
					</span>
					<span className="truncate font-medium text-title-foreground">
						Overview
					</span>
				</nav>
			</header>
			<main className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
				<div className="grid gap-2.5">
					<span className="h-5 w-56 max-w-full rounded-md bg-foreground/6" />
					<span className="h-3 w-80 max-w-full rounded-md bg-foreground/6" />
				</div>
				<div className="grid min-h-60 flex-1 place-items-center rounded-xl border border-dashed border-border-strong/60 bg-background text-sm text-muted-foreground">
					Page content
				</div>
			</main>
		</div>
	);
};

const Shell = () => {
	const [showCard, setShowCard] = useState(true);
	const { resizeSidebar, isResizedSidebar } = useSidebarContext();
	return (
		<div className="min-h-dvh bg-subtle text-sm text-foreground">
			<SidebarOverlayElement className="md:hidden invisible opacity-0 fx-open:visible fx-open:opacity-100 ease-linear transition-[opacity,visibility] duration-200 z-40" />
			<SidebarBase className="group/sidebar fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] -translate-x-full flex-col gap-5 overflow-hidden whitespace-nowrap border-e border-border bg-background p-3 transition-[translate,width] duration-200 ease-linear fx-open:translate-x-0 md:w-64 md:translate-x-0 md:data-[resized=true]:w-17">
				<TeamSwitcher />

				<nav
					aria-label="Main"
					className="-mx-3 flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain px-3 [scrollbar-width:thin]"
				>
					<ul className="flex flex-col gap-0.5">
						{nav.map((item) => (
							<li key={item.label}>
								<Tooltip
									delay={0}
									closeDelay={0}
									isDisabled={!isResizedSidebar}
								>
									<Link
										href="#"
										aria-current={item.active ? "page" : undefined}
										className={cx(
											"flex h-8.5 items-center gap-2.5 rounded-ui px-2.5 text-foreground transition-colors",
											"hover:bg-muted hover:text-title-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary",
											"aria-[current=page]:bg-muted aria-[current=page]:font-medium aria-[current=page]:text-title-foreground",
											"group-data-[resized=true]/sidebar:justify-center group-data-[resized=true]/sidebar:px-0",
										)}
									>
										<Icon name={item.icon} className="shrink-0" />
										<span
											className={cx(
												"flex-1 truncate",
												"group-data-[resized=true]/sidebar:sr-only",
											)}
										>
											{item.label}
										</span>
										{item.count && (
											<Badge
												variant="outline"
												className={cx(
													"border-transparent bg-primary/10 text-primary",
													"group-data-[resized=true]/sidebar:hidden",
												)}
											>
												{item.count}
											</Badge>
										)}
									</Link>
									<TooltipContent placement="right" offset={8} inverse>
										{item.label}
									</TooltipContent>
								</Tooltip>
							</li>
						))}
					</ul>

					<Disclosure defaultExpanded className="flex flex-col gap-0.5">
						{({ isExpanded }) => (
							<>
								<RACButton
									slot="trigger"
									className={cx(
										"flex h-7 w-full cursor-pointer items-center justify-between rounded-ui px-2.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase outline-hidden data-hovered:text-title-foreground data-focus-visible:ring-2 data-focus-visible:ring-ring",
										"group-data-[resized=true]/sidebar:hidden",
									)}
								>
									Projects
									<Icon
										name="ph--caret-down"
										size="xs"
										className={cx(
											"transition-transform",
											!isExpanded && "-rotate-90",
										)}
									/>
								</RACButton>
								<DisclosurePanel>
									<ul className="flex flex-col gap-0.5">
										{projects.map((project) => (
											<li key={project.label}>
												<Tooltip
													delay={0}
													closeDelay={0}
													isDisabled={!isResizedSidebar}
												>
													<Link
														href="#"
														className={cx(
															"flex h-8 items-center gap-2.5 rounded-ui px-2.5 text-foreground transition-colors hover:bg-muted hover:text-title-foreground",
															"group-data-[resized=true]/sidebar:justify-center group-data-[resized=true]/sidebar:px-0",
														)}
													>
														<span
															className={cx(
																"size-2 shrink-0 rounded-full",
																project.tone,
															)}
														/>
														<span
															className={cx(
																"truncate",
																"group-data-[resized=true]/sidebar:sr-only",
															)}
														>
															{project.label}
														</span>
													</Link>
													<TooltipContent placement="right" offset={8} inverse>
														{project.label}
													</TooltipContent>
												</Tooltip>
											</li>
										))}
									</ul>
								</DisclosurePanel>
							</>
						)}
					</Disclosure>
				</nav>

				<div className="flex shrink-0 flex-col gap-3">
					{showCard && (
						<div
							className={cx(
								"relative flex min-w-58 flex-col gap-3 rounded-ui bg-muted/60 p-3 whitespace-normal",
								"group-data-[resized=true]/sidebar:hidden",
							)}
						>
							<Button
								variant="ghost"
								size="icon-xs"
								aria-label="Dismiss"
								className="absolute top-1.5 right-1.5 size-6"
								onPress={() => setShowCard(false)}
							>
								<Icon name="ph--x" size="xs" />
							</Button>
							<span className="flex flex-col gap-0.5 pe-5">
								<span className="font-medium text-title-foreground">
									{seats.used} of {seats.total} seats used
								</span>
								<span className="text-xs text-muted-foreground">
									Scale adds SSO and an audit log.
								</span>
							</span>
							<ProgressBar
								aria-label="Seats used"
								value={seats.used}
								maxValue={seats.total}
								className="w-full text-primary"
							>
								<ProgressBarTrack />
							</ProgressBar>
							<Button size="sm" className="w-full justify-center">
								Upgrade
							</Button>
						</div>
					)}

					<Button
						variant="ghost"
						size="sm"
						aria-label={
							isResizedSidebar ? "Expand sidebar" : "Collapse sidebar"
						}
						onPress={() => resizeSidebar?.()}
						className={cx(
							"hidden w-full justify-start gap-2.5 px-2.5 text-muted-foreground md:flex",
							"group-data-[resized=true]/sidebar:justify-center group-data-[resized=true]/sidebar:px-0",
						)}
					>
						<Icon name="ph--sidebar-simple" />
						<span className="group-data-[resized=true]/sidebar:sr-only">
							Collapse
						</span>
					</Button>

					<AccountMenu />
				</div>
			</SidebarBase>
			<Content />
		</div>
	);
};

export const Sidebar06 = () => {
	return (
		<SidebarProvider>
			<Shell />
		</SidebarProvider>
	);
};
