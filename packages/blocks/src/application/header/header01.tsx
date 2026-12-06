import { Avatar } from "@/components/jk/avatar";
import { Button, buttonVariants } from "@/components/jk/button";
import { Keyboard } from "@/components/jk/keyboard";
import {
	Menu,
	MenuContent,
	MenuHeader,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuSection,
	MenuSeparator,
	MenuSubMenu,
} from "@/components/jk/menu";

export const Header01 = () => {
	return (
		<header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
			<div className="px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
				<div className="flex items-center gap-6 min-w-0">
					<button
						type="button"
						className={buttonVariants({
							variant: "ghost",
							size: "icon-sm",
							className: "rounded-md flex lg:hidden",
						})}
						data-testid="button-menu"
					>
						<span aria-hidden="true" className="iconify ph--list" />
					</button>
					<div className="flex items-baseline gap-3 min-w-0">
						<h1
							className="text-[17px] font-semibold tracking-tight text-foreground truncate shrink-0"
							data-testid="header-title"
						>
							Reports
						</h1>
					</div>
				</div>

				<div className="flex items-center gap-2">
					<button
						type="button"
						className="hidden md:flex items-center gap-2 h-9 px-3 rounded-lg border border-border bg-background text-muted-foreground text-sm hover:bg-muted/50 transition-colors"
						data-testid="header-search"
					>
						<span
							aria-hidden="true"
							className="iconify ph--magnifying-glass size-4"
						/>
						<span className="text-muted-foreground">Search report</span>
						<Keyboard size="none" className="size-5 d-flex-place-center ml-3">
							<span className="iconify ph--command" />
						</Keyboard>
						<Keyboard size="none" className="size-5 d-flex-place-center">
							K
						</Keyboard>
					</button>

					<span className="hidden sm:block w-px h-6 bg-border mx-1" />

					<Button
						size="icon-sm"
						variant="ghost"
						className="relative"
						aria-label="Help"
					>
						<span aria-hidden="true" className="iconify ph--question" />
					</Button>
					<Button
						size="icon-sm"
						variant="ghost"
						className="relative"
						aria-label="Notifications"
					>
						<span aria-hidden="true" className="iconify ph--bell" />
						<span
							className="absolute -top-0.5 -right-0.5 size-4 bg-destructive text-white text-[10px] font-semibold rounded-full flex items-center justify-center border-2 border-background"
							data-testid="notification-badge"
						>
							4
						</span>
					</Button>

					<span className="w-px h-6 bg-border mx-1" />

					<Menu>
						<Button
							variant="ghost"
							className="hover:bg-transparent flex items-center gap-2.5 p-1.5 -m-1.5 rounded-lg hover:bg-muted/60 transition-colors cursor-pointer"
						>
							<Avatar
								size="sm"
								radius="full"
								src="/johnkat_mj.webp"
								width="200"
								height="200"
								alt="Johnkat MJ"
							/>
							<span className="hidden lg:block text-left">
								<span className="block text-sm font-medium text-foreground leading-4">
									Johnkat MJ
								</span>
								<span className="block text-xs text-muted-foreground mt-0.5">
									Admin
								</span>
							</span>
							<span
								aria-hidden="true"
								className="iconify ph--caret-down text-xs text-muted-foreground hidden lg:block"
							/>
						</Button>

						<MenuContent
							popover={{ placement: "bottom right" }}
							className="min-w-54"
						>
							<MenuHeader separator>
								<span className="block">johnkatmj@gmail.com</span>
								<span className="font-normal text-muted-foreground">@jmj</span>
							</MenuHeader>

							<MenuSection>
								<MenuItem href="#profile">
									<MenuIcon aria-hidden="true">
										<span className="iconify ph--user" />
									</MenuIcon>
									<MenuLabel>Profile</MenuLabel>
								</MenuItem>
								<MenuItem href="#settings">
									<MenuIcon aria-hidden="true">
										<span className="iconify ph--gear-six" />
									</MenuIcon>
									<MenuLabel>Settings</MenuLabel>
								</MenuItem>
								<MenuItem href="#keyboard">
									<MenuIcon aria-hidden="true">
										<span className="iconify ph--keyboard" />
									</MenuIcon>
									<MenuLabel>Keyboard shortcuts</MenuLabel>
								</MenuItem>
							</MenuSection>

							<MenuSeparator />

							<MenuSubMenu>
								<MenuItem>
									<MenuIcon aria-hidden="true">
										<span className="iconify ph--sun-horizon" />
									</MenuIcon>
									<MenuLabel>Switch theme</MenuLabel>
								</MenuItem>
								<MenuContent>
									<MenuItem>
										<MenuIcon aria-hidden="true">
											<span className="iconify ph--monitor" />
										</MenuIcon>
										<MenuLabel>System</MenuLabel>
									</MenuItem>
									<MenuItem>
										<MenuIcon aria-hidden="true">
											<span className="iconify ph--moon-stars" />
										</MenuIcon>
										<MenuLabel>Dark</MenuLabel>
									</MenuItem>
									<MenuItem>
										<MenuIcon aria-hidden="true">
											<span className="iconify ph--sun-dim" />
										</MenuIcon>
										<MenuLabel>Light</MenuLabel>
									</MenuItem>
								</MenuContent>
							</MenuSubMenu>

							<MenuSeparator />

							<MenuItem variant="destructive" href="#logout">
								<MenuIcon aria-hidden="true" className="text-current">
									<span className="iconify ph--sign-out text-current" />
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
