import type { Selection } from "react-aria-components";
import { Avatar } from "#/components/jk/avatar";
import { Button } from "#/components/jk/button";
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
import { type ThemeMode, useTheme } from "#/hooks/use-theme";

const user = {
	name: "Alex Morgan",
	email: "alex@mailpulse.io",
	avatar: "/avatar.webp",
};

const themes: { id: ThemeMode; label: string; icon: string }[] = [
	{ id: "light", label: "Light", icon: "ph--sun" },
	{ id: "dark", label: "Dark", icon: "ph--moon" },
	{ id: "system", label: "System", icon: "ph--desktop" },
];

/** Avatar du header : profil, choix du theme, deconnexion. */
export function UserMenu() {
	const { mode, setMode } = useTheme();

	const onThemeChange = (keys: Selection) => {
		const [next] = keys === "all" ? [] : [...keys];
		if (next) setMode(next as ThemeMode);
	};

	return (
		<Menu>
			<Button
				variant="outline"
				size="icon-sm"
				aria-label="Open user menu"
				className="overflow-hidden p-0"
			>
				<Avatar src={user.avatar} alt="" radius="none" className="size-full" />
			</Button>
			<MenuContent popover={{ placement: "bottom end" }} className="min-w-56">
				<MenuHeader separator>
					<span className="block">{user.name}</span>
					<span className="font-normal text-muted-foreground">
						{user.email}
					</span>
				</MenuHeader>
				<MenuSection>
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
				</MenuSection>
				<MenuSeparator />
				<MenuSection
					label="Theme"
					selectionMode="single"
					selectedKeys={new Set([mode])}
					onSelectionChange={onThemeChange}
					disallowEmptySelection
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
