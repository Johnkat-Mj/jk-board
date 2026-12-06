import { useEffect, useRef } from "react";
import {
	Input as RACInput,
	SearchField,
} from "react-aria-components/SearchField";
import { Avatar } from "@/components/jk/avatar";
import { Button, buttonVariants } from "@/components/jk/button";
import { Icon } from "@/components/jk/icon";
import { Keyboard } from "@/components/jk/keyboard";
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
import { cx } from "@/lib/utils";

const brand = { name: "Ledger", icon: "ph--receipt" };
const nav = [
	{ icon: "ph--squares-four", label: "Overview", active: true },
	{ icon: "ph--receipt", label: "Invoices" },
	{ icon: "ph--arrows-clockwise", label: "Recurring" },
	{ icon: "ph--users", label: "Clients", dot: true },
	{ icon: "ph--credit-card", label: "Expenses" },
];
const user = {
	name: "Ines Laurent",
	email: "ines@northlight.test",
	initials: "IL",
};
const tabs = [
	{ label: "Overview", active: true },
	{ label: "Invoices" },
	{ label: "Expenses" },
];
const notifications = [
	{ title: "Soylent Co.", text: "LDG-0427 · Today", amount: "+€7,200" },
	{ title: "Initech", text: "LDG-0425 · Yesterday", amount: "+€2,800" },
	{ title: "Acme Corporation", text: "LDG-0419 · Oct 9", amount: "+€1,800" },
];

const railLink =
	"relative flex size-9 items-center justify-center rounded-[calc(var(--radius-ui)-1px)] text-muted-foreground transition-colors hover:bg-muted hover:text-title-foreground aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground";

const Rail = () => (
	<>
		<SidebarOverlayElement className="md:hidden invisible opacity-0 fx-open:visible fx-open:opacity-100 ease-linear transition-[opacity,visibility] duration-200 z-40" />
		<SidebarBase className="fixed inset-y-0 left-0 z-50 flex h-dvh w-16 -translate-x-full flex-col items-center gap-4 bg-subtle py-3 transition-[translate] duration-200 ease-linear fx-open:translate-x-0 md:w-14 md:translate-x-0">
			<a
				href="/"
				aria-label={brand.name}
				className="flex size-8 shrink-0 items-center justify-center rounded-[calc(var(--radius-ui)-1px)] bg-primary text-primary-foreground"
			>
				<Icon name={brand.icon} size="sm" />
			</a>

			<nav aria-label="Main" className="flex flex-col items-center gap-1">
				{nav.map((item) => (
					<a
						key={item.label}
						href="/"
						title={item.label}
						aria-label={item.label}
						aria-current={item.active ? "page" : undefined}
						className={railLink}
					>
						<Icon name={item.icon} />
						{item.dot && (
							<span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-primary ring-2 ring-subtle" />
						)}
					</a>
				))}
			</nav>

			<span className="flex-1" />

			<a href="/" title="Settings" aria-label="Settings" className={railLink}>
				<Icon name="ph--gear-six" />
			</a>
			<Menu>
				<MenuTrigger aria-label="Account" className="rounded-full">
					<Avatar
						size="xs"
						text={user.initials}
						className="font-mono ring-1 ring-border"
					/>
				</MenuTrigger>
				<MenuContent popover={{ placement: "right bottom" }} className="w-60">
					<MenuHeader separator>
						<span className="flex flex-col px-2 pt-1.5 pb-1">
							<span className="font-medium text-title-foreground">
								{user.name}
							</span>
							<span className="text-xs font-normal text-muted-foreground">
								{user.email}
							</span>
						</span>
					</MenuHeader>
					{(
						[
							["ph--user", "Profile"],
							["ph--buildings", "Business settings"],
							["ph--credit-card", "Billing"],
						] as const
					).map(([icon, label]) => (
						<MenuItem key={label}>
							<MenuIcon aria-hidden="true">
								<Icon name={icon} />
							</MenuIcon>
							<MenuLabel>{label}</MenuLabel>
						</MenuItem>
					))}
					<MenuSeparator />
					<MenuItem variant="destructive">
						<MenuIcon aria-hidden="true">
							<Icon name="ph--sign-out" className="text-current" />
						</MenuIcon>
						<MenuLabel>Sign out</MenuLabel>
					</MenuItem>
				</MenuContent>
			</Menu>
		</SidebarBase>
	</>
);

const Shell = ({ children }: { children?: React.ReactNode }) => {
	const search = useRef<HTMLInputElement>(null);

	// ⌘K / Ctrl+K met la recherche au point.
	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
				event.preventDefault();
				search.current?.focus();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, []);

	const toggleDark = () => {
		const dark = document.documentElement.classList.toggle("dark");
		try {
			localStorage.setItem("theme", dark ? "dark" : "light");
		} catch {}
	};

	return (
		<div className="min-h-dvh bg-subtle text-[13px] text-foreground">
			<Rail />
			<div className="flex h-dvh flex-col overflow-hidden md:py-2 md:pe-2 md:ps-14">
				<div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-background md:rounded-card md:ring-1 md:ring-border">
					<header className="flex h-11 shrink-0 items-center gap-3 border-b border-border px-3 sm:gap-4 sm:px-4">
						<SidebarToggler aria-label="Open navigation" className="md:hidden">
							<Icon name="ph--list" />
						</SidebarToggler>

						<nav
							aria-label="Breadcrumb"
							className="flex min-w-0 items-center gap-1.5"
						>
							<span className="font-medium whitespace-nowrap text-title-foreground">
								Northlight Studio
							</span>
							<span className="text-border-strong" aria-hidden="true">
								/
							</span>
							<span className="hidden sm:inline">Billing</span>
							<span
								className="hidden text-border-strong sm:inline"
								aria-hidden="true"
							>
								/
							</span>
							<span className="truncate text-muted-foreground">Overview</span>
						</nav>

						<nav
							aria-label="Section"
							className="hidden items-center gap-0.5 lg:flex"
						>
							{tabs.map((tab) => (
								<a
									key={tab.label}
									href="/"
									aria-current={tab.active ? "page" : undefined}
									className="rounded-md px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:text-title-foreground aria-[current=page]:bg-muted aria-[current=page]:font-medium aria-[current=page]:text-title-foreground"
								>
									{tab.label}
								</a>
							))}
						</nav>

						<span className="flex-1" />

						<search className="hidden md:block">
							<SearchField
								aria-label="Search"
								className="flex h-7.5 w-64 items-center gap-2 rounded-[calc(var(--radius-ui)-2px)] px-2.5 text-muted-foreground ring-1 ring-border-strong ring-inset focus-within:ring-title-foreground"
							>
								<Icon name="ph--magnifying-glass" size="xs" />
								<RACInput
									ref={search}
									placeholder="Find an invoice or client…"
									className="min-w-0 flex-1 bg-transparent text-xs text-title-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
								/>
								<Keyboard size="xs">⌘K</Keyboard>
							</SearchField>
						</search>

						<Button size="sm" className="gap-1.5">
							<Icon name="ph--plus" size="xs" />
							<span className="hidden sm:inline">New invoice</span>
						</Button>

						<Button
							variant="ghost"
							size="icon-sm"
							aria-label="Toggle dark mode"
							onPress={toggleDark}
						>
							<Icon name="ph--moon" className="dark:hidden" />
							<Icon name="ph--sun" className="hidden dark:flex" />
						</Button>

						<Menu>
							<MenuTrigger
								aria-label="Notifications"
								className={cx(
									buttonVariants({ variant: "ghost", size: "icon-sm" }),
									"relative",
								)}
							>
								<Icon name="ph--bell" />
								<span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-primary ring-2 ring-background" />
							</MenuTrigger>
							<MenuContent
								popover={{ placement: "bottom end" }}
								className="w-80"
							>
								<MenuHeader separator>
									<span className="flex items-center justify-between px-2 pt-1.5 pb-1">
										<span className="font-medium text-title-foreground">
											Payments received
										</span>
										<span className="font-mono text-[11px] font-normal text-muted-foreground uppercase">
											{notifications.length} new
										</span>
									</span>
								</MenuHeader>
								{notifications.map((notification) => (
									<MenuItem
										key={notification.title}
										textValue={notification.title}
									>
										<MenuLabel className="flex w-full items-start justify-between gap-3">
											<span className="flex flex-col">
												<span className="text-title-foreground">
													{notification.title}
												</span>
												<span className="text-xs text-muted-foreground">
													{notification.text}
												</span>
											</span>
											<span className="font-medium text-title-foreground tabular-nums">
												{notification.amount}
											</span>
										</MenuLabel>
									</MenuItem>
								))}
							</MenuContent>
						</Menu>
					</header>

					<main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
						{children}
					</main>
				</div>
			</div>
		</div>
	);
};

/** The shell with a slot for the page; `Sidebar07` below is the empty demo. */
export const Sidebar07Layout = ({
	children,
}: {
	children?: React.ReactNode;
}) => {
	return (
		<SidebarProvider>
			<Shell>{children}</Shell>
		</SidebarProvider>
	);
};

export const Sidebar07 = () => <Sidebar07Layout />;
