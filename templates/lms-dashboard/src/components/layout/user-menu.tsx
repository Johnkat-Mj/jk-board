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
import { user } from "#/data/lms";
import { type ThemeMode, useTheme } from "#/hooks/use-theme";
import { cx } from "#/lib/utils";

const themes: { id: ThemeMode; label: string; icon: string }[] = [
	{ id: "light", label: "Light", icon: "hugeicons--sun-03" },
	{ id: "dark", label: "Dark", icon: "hugeicons--moon-02" },
	{ id: "system", label: "System", icon: "hugeicons--computer" },
];

/** Account menu: profile, appearance (light, dark, system), log out. */
export function UserMenu() {
	const { mode, setMode } = useTheme();
	return (
		<Menu>
			<Button
				variant="ghost"
				aria-label="Open account menu"
				className="size-9 p-0"
			>
				<Avatar size="xs" src={user.avatar} alt="" className="shrink-0" />
			</Button>
			<MenuContent popover={{ placement: "bottom end" }} className="min-w-56">
				<MenuHeader separator>
					<span className="block">{user.name}</span>
					<span className="font-normal text-muted-foreground">
						{user.email}
					</span>
				</MenuHeader>
				<MenuItem textValue="Profile">
					<MenuIcon aria-hidden="true">
						<span className="iconify hugeicons--user-circle" />
					</MenuIcon>
					<MenuLabel>Profile</MenuLabel>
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
								<span className={cx("iconify", theme.icon)} />
							</MenuIcon>
							<MenuLabel>{theme.label}</MenuLabel>
						</MenuItem>
					))}
				</MenuSection>
				<MenuSeparator />
				<MenuItem variant="destructive" textValue="Log out">
					<MenuIcon aria-hidden="true" className="text-current">
						<span className="iconify hugeicons--logout-01" />
					</MenuIcon>
					<MenuLabel>Log out</MenuLabel>
				</MenuItem>
			</MenuContent>
		</Menu>
	);
}
