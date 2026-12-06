import { Avatar } from "#/components/jk/avatar";
import { Button } from "#/components/jk/button";
import {
	Input,
	InputGroup,
	InputLeading,
	InputTrailing,
} from "#/components/jk/input";
import { Keyboard } from "#/components/jk/keyboard";
import {
	Menu,
	MenuContent,
	MenuHeader,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuSection,
	MenuSeparator,
} from "#/components/jk/menu";
import { SidebarToggler } from "#/components/jk/sidebar";
import { type ThemeMode, useTheme } from "#/hooks/use-theme";

const themes: { id: ThemeMode; label: string; icon: string }[] = [
	{ id: "light", label: "Light", icon: "ph--sun" },
	{ id: "dark", label: "Dark", icon: "ph--moon" },
	{ id: "system", label: "System", icon: "ph--desktop" },
];

function Breadcrumb() {
	return (
		<nav aria-label="Breadcrumb" className="min-w-0">
			<ol className="flex items-center gap-1 text-sm">
				<li className="hidden items-center gap-1 text-muted-foreground sm:flex">
					<span
						aria-hidden="true"
						className="iconify ph--squares-four-fill size-3.5"
					/>
					<a href="/" className="hover:text-foreground">
						Workspace
					</a>
					<span
						aria-hidden="true"
						className="iconify ph--caret-right size-3.5"
					/>
				</li>
				<li>
					<span aria-current="page" className="truncate text-foreground">
						Analytics
					</span>
				</li>
			</ol>
		</nav>
	);
}

/** Avatar : profil, reglages, apparence (clair / sombre / systeme), deconnexion. */
function UserMenu() {
	const { mode, setMode } = useTheme();
	return (
		<Menu>
			<Button
				variant="outline"
				size="icon-sm"
				aria-label="Open user menu"
				className="overflow-hidden p-0"
			>
				<Avatar src="/avatar.webp" alt="" radius="none" className="size-full" />
			</Button>
			<MenuContent popover={{ placement: "bottom end" }} className="min-w-56">
				<MenuHeader separator>
					<span className="block">Alex Morgan</span>
					<span className="font-normal text-muted-foreground">
						alex@dispatch.so
					</span>
				</MenuHeader>
				<MenuItem href="#">
					<MenuIcon aria-hidden="true">
						<span className="iconify ph--user-circle" />
					</MenuIcon>
					<MenuLabel>Profile</MenuLabel>
				</MenuItem>
				<MenuItem href="#">
					<MenuIcon aria-hidden="true">
						<span className="iconify ph--gear-six" />
					</MenuIcon>
					<MenuLabel>Settings</MenuLabel>
				</MenuItem>
				<MenuSeparator />
				<MenuSection
					label="Appearance"
					selectionMode="single"
					disallowEmptySelection
					selectedKeys={new Set([mode])}
					onSelectionChange={(keys) => {
						const [next] = keys === "all" ? [] : [...keys];
						if (next) setMode(next as ThemeMode);
					}}
				>
					{themes.map((theme) => (
						<MenuItem key={theme.id} id={theme.id} textValue={theme.label}>
							<MenuIcon aria-hidden="true">
								<span className={`iconify ${theme.icon}`} />
							</MenuIcon>
							<MenuLabel>{theme.label}</MenuLabel>
						</MenuItem>
					))}
				</MenuSection>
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

export function AppHeader() {
	return (
		<header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/90 px-4 backdrop-blur sm:px-5">
			<div className="flex min-w-0 items-center gap-2">
				<SidebarToggler aria-label="Open sidebar" className="md:hidden">
					<span
						aria-hidden="true"
						className="iconify ph--sidebar-simple size-4"
					/>
				</SidebarToggler>
				<Breadcrumb />
			</div>

			<div className="flex items-center gap-1.5">
				<search className="hidden w-60 md:block">
					<InputGroup size="sm">
						<InputLeading absolute>
							<span
								aria-hidden="true"
								className="iconify ph--magnifying-glass size-3.5 text-muted-foreground"
							/>
						</InputLeading>
						<Input
							variant="unstyled"
							placeholder="Search…"
							aria-label="Search"
							className="ps-8"
						/>
						<InputTrailing absolute className="gap-0.5">
							<Keyboard size="xs">⌘</Keyboard>
							<Keyboard size="xs">K</Keyboard>
						</InputTrailing>
					</InputGroup>
				</search>
				<Button
					variant="ghost"
					size="icon-sm"
					aria-label="Search"
					className="md:hidden"
				>
					<span
						aria-hidden="true"
						className="iconify ph--magnifying-glass size-4"
					/>
				</Button>
				<Button variant="outline" size="sm" className="hidden sm:inline-flex">
					Help
				</Button>
				<UserMenu />
			</div>
		</header>
	);
}
