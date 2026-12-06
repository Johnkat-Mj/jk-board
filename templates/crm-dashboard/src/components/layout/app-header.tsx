import { Avatar } from "#/components/jk/avatar";
import { Button } from "#/components/jk/button";
import { Input, InputGroup, InputLeading } from "#/components/jk/input";
import {
	Menu,
	MenuContent,
	MenuHeader,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuSeparator,
} from "#/components/jk/menu";
import { SidebarToggler } from "#/components/jk/sidebar";
import { user } from "#/data/crm";

function UserMenu() {
	return (
		<Menu>
			<Button
				variant="ghost"
				aria-label="Open user menu"
				className="h-10 gap-2.5 rounded-ui px-1.5 sm:pr-2.5"
			>
				<Avatar src={user.avatar} alt="" size="sm" className="shrink-0" />
				<span className="hidden text-left sm:block">
					<span className="block text-sm font-medium text-title-foreground">
						{user.name}
					</span>
					<span className="block text-xs font-normal text-muted-foreground">
						{user.role}
					</span>
				</span>
				<span
					aria-hidden="true"
					className="iconify ph--caret-down hidden size-4 text-muted-foreground sm:block"
				/>
			</Button>
			<MenuContent popover={{ placement: "bottom end" }} className="min-w-56">
				<MenuHeader separator>
					<span className="block">{user.name}</span>
					<span className="font-normal text-muted-foreground">
						{user.email}
					</span>
				</MenuHeader>
				<MenuItem href="#">
					<MenuIcon aria-hidden="true">
						<span className="iconify ph--user" />
					</MenuIcon>
					<MenuLabel>Profile</MenuLabel>
				</MenuItem>
				<MenuItem href="#">
					<MenuIcon aria-hidden="true">
						<span className="iconify ph--credit-card" />
					</MenuIcon>
					<MenuLabel>Billing</MenuLabel>
				</MenuItem>
				<MenuSeparator />
				<MenuItem variant="destructive" href="#">
					<MenuIcon aria-hidden="true" className="text-current">
						<span className="iconify ph--sign-out" />
					</MenuIcon>
					<MenuLabel>Log out</MenuLabel>
				</MenuItem>
			</MenuContent>
		</Menu>
	);
}

/**
 * Barre du haut, posee sur le fond pierre. Controles a 40px : recherche
 * `InputGroup size="lg"`, periode et notifications `icon`/`h-10`.
 */
export function AppHeader() {
	return (
		<header className="flex h-16 shrink-0 items-center gap-3 px-4 sm:px-6">
			<SidebarToggler aria-label="Open sidebar" className="lg:hidden">
				<span
					aria-hidden="true"
					className="iconify ph--sidebar-simple size-4.5"
				/>
			</SidebarToggler>

			<search className="max-w-md flex-1 max-sm:hidden">
				<InputGroup size="md" className="bg-card shadow-xs">
					<InputLeading absolute>
						<span
							aria-hidden="true"
							className="iconify ph--magnifying-glass size-4 text-muted-foreground"
						/>
					</InputLeading>
					<Input
						variant="unstyled"
						placeholder="Search"
						aria-label="Search"
						className="ps-10"
					/>
				</InputGroup>
			</search>

			<div className="ms-auto flex items-center gap-2">
				<Button variant="outline" className="hidden h-9 bg-card md:inline-flex">
					<span
						aria-hidden="true"
						className="iconify ph--calendar-blank size-4 text-muted-foreground"
					/>
					Oct 1 – Oct 31, 2026
					<span
						aria-hidden="true"
						className="iconify ph--caret-down size-4 text-muted-foreground"
					/>
				</Button>
				<Button
					variant="ghost"
					size="icon"
					aria-label="Notifications, 3 unread"
					className="relative rounded-ui"
				>
					<span aria-hidden="true" className="iconify ph--bell size-4.5" />
					<span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-primary ring-2 ring-surface-background" />
				</Button>
				<UserMenu />
			</div>
		</header>
	);
}
