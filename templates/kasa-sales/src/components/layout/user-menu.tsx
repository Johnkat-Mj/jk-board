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
	name: "Ana Ruiz",
	email: "ana.ruiz@kasa.africa",
	avatar: "/avatar.webp",
};

const themes: { id: ThemeMode; label: string; icon: string }[] = [
	{ id: "light", label: "Light", icon: "tabler--sun" },
	{ id: "dark", label: "Dark", icon: "tabler--moon" },
	{ id: "system", label: "System", icon: "tabler--device-desktop" },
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
				variant="ghost"
				size="icon-xs"
				radius="full"
				aria-label="Open user menu"
				className="size-8 overflow-hidden p-0"
			>
				<Avatar src={user.avatar} alt="" className="size-full" />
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
							<span className="iconify tabler--user-circle" />
						</MenuIcon>
						<MenuLabel>Profile</MenuLabel>
					</MenuItem>
					<MenuItem href="#">
						<MenuIcon aria-hidden="true">
							<span className="iconify tabler--settings" />
						</MenuIcon>
						<MenuLabel>Settings</MenuLabel>
					</MenuItem>
				</MenuSection>
				<MenuSeparator />
				<MenuSection
					label="Appearance"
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
						<span className="iconify tabler--logout" />
					</MenuIcon>
					<MenuLabel>Log out</MenuLabel>
				</MenuItem>
			</MenuContent>
		</Menu>
	);
}
