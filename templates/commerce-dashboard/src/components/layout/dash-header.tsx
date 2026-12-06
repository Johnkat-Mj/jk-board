import { Button as RACButton } from "react-aria-components";
import { Avatar } from "../jk/avatar";
import { Button } from "../jk/button";
import { Input, InputGroup, InputLeading, InputTrailing } from "../jk/input";
import { Keyboard } from "../jk/keyboard";
import {
	Menu,
	MenuContent,
	MenuHeader,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuSection,
	MenuSeparator,
} from "../jk/menu";
import { SidebarToggler } from "../jk/sidebar";
import ThemeToggle from "../theme-toggle";

const notifications: Array<{ title: string; detail: string; unread: boolean }> =
	[
		{
			title: "New order #3921",
			detail: "Marcus Green · $284.00 · 4 min ago",
			unread: true,
		},
		{
			title: "Low stock alert",
			detail: "Mechanical Keyboard TKL · 18 left",
			unread: true,
		},
		{
			title: "Payout completed",
			detail: "$12,480 sent to your bank · 1 h ago",
			unread: false,
		},
	];

export const DashHeader = () => {
	return (
		<header className="sticky top-0 z-35 border-b border-border bg-card">
			<div className="flex h-16 items-center gap-3 px-4 sm:px-6">
				{/* Left: mobile toggle */}
				<div className="flex shrink-0 items-center lg:hidden">
					<SidebarToggler
						variant="ghost"
						size="icon-sm"
						aria-label="Open sidebar"
					>
						<span
							aria-hidden="true"
							className="iconify solar--hamburger-menu-bold size-4"
						/>
					</SidebarToggler>
				</div>

				{/* Center: search */}
				<search className="flex flex-1 px-1">
					<InputGroup size="md" className="w-full max-w-sm bg-card">
						<InputLeading absolute>
							<span
								aria-hidden="true"
								className="iconify solar--magnifer-linear size-4 text-muted-foreground"
							/>
						</InputLeading>
						<Input
							variant="unstyled"
							placeholder="Search orders, products…"
							aria-label="Search"
							className="ps-9"
						/>
						<InputTrailing absolute className="max-sm:hidden">
							<Keyboard size="xs">⌘K</Keyboard>
						</InputTrailing>
					</InputGroup>
				</search>

				{/* Right: actions */}
				<div className="flex shrink-0 items-center gap-2">
					{/* Quick action */}
					<Button size="sm" className="hidden md:flex">
						<span
							aria-hidden="true"
							className="iconify solar--add-circle-linear size-4"
						/>
						New order
					</Button>

					{/* Notifications */}
					<Menu>
						<Button
							variant="outline"
							size="icon-sm"
							aria-label="Notifications"
							className="relative bg-card"
						>
							<span
								aria-hidden="true"
								className="iconify solar--bell-linear size-4.5"
							/>
							<span className="absolute right-2 top-2 size-2 rounded-full bg-destructive ring-2 ring-card" />
						</Button>
						<MenuContent popover={{ placement: "bottom end" }} className="w-80">
							<MenuHeader separator>
								<span className="flex items-center justify-between">
									<span className="font-semibold">Notifications</span>
									<span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive-text">
										2 new
									</span>
								</span>
							</MenuHeader>
							{notifications.map(({ title, detail, unread }) => (
								<MenuItem key={title} className="items-start gap-3 py-3">
									<span
										className={`mt-0.5 size-2 shrink-0 rounded-full ${unread ? "bg-primary" : "bg-transparent"}`}
									/>
									<MenuLabel>
										<span className="block text-sm font-medium text-foreground">
											{title}
										</span>
										<span className="mt-0.5 block whitespace-normal text-xs text-muted-foreground">
											{detail}
										</span>
									</MenuLabel>
								</MenuItem>
							))}
							<div className="border-t border-border px-3 py-2">
								<RACButton className="w-full text-center text-xs font-medium text-primary hover:underline">
									View all notifications
								</RACButton>
							</div>
						</MenuContent>
					</Menu>

					{/* User menu */}
					<Menu>
						<Button
							variant="outline"
							size="icon-sm"
							aria-label="Account menu"
							className="overflow-hidden p-0"
						>
							<Avatar
								src="/avatar.webp"
								alt=""
								radius="none"
								className="size-full"
							/>
						</Button>
						<MenuContent
							popover={{ placement: "bottom end" }}
							className="min-w-56"
						>
							<MenuHeader separator>
								<span className="block text-sm font-semibold">Alex Kim</span>
								<span className="font-normal text-muted-foreground text-xs">
									alex@shopflow.com
								</span>
							</MenuHeader>
							<MenuSection>
								<MenuItem href="#profile">
									<MenuIcon aria-hidden="true">
										<span className="iconify solar--user-circle-bold" />
									</MenuIcon>
									<MenuLabel>Profile</MenuLabel>
								</MenuItem>
								<MenuItem href="#billing">
									<MenuIcon aria-hidden="true">
										<span className="iconify solar--card-bold" />
									</MenuIcon>
									<MenuLabel>Billing</MenuLabel>
								</MenuItem>
								<MenuItem href="#settings">
									<MenuIcon aria-hidden="true">
										<span className="iconify solar--settings-bold" />
									</MenuIcon>
									<MenuLabel>Settings</MenuLabel>
								</MenuItem>
							</MenuSection>
							<MenuSeparator />
							<ThemeToggle />
							<MenuSeparator />
							<MenuItem variant="destructive" href="#logout">
								<MenuIcon aria-hidden="true" className="text-current">
									<span className="iconify solar--logout-2-bold text-current" />
								</MenuIcon>
								<MenuLabel>Log out</MenuLabel>
							</MenuItem>
						</MenuContent>
					</Menu>
				</div>
			</div>
		</header>
	);
};
