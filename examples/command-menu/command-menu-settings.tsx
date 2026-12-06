"use client";

import { useState } from "react";
import type { Selection } from "react-aria-components";
import { Button } from "@/components/jk/button";
import {
	CommandMenu,
	CommandMenuDescription,
	CommandMenuFooter,
	CommandMenuItem,
	CommandMenuLabel,
	CommandMenuList,
	CommandMenuSearch,
	CommandMenuSection,
	CommandMenuShortcut,
} from "@/components/jk/command-menu";

const Icon = ({ name }: { name: string }) => (
	<span data-slot="icon" aria-hidden="true" className={`iconify ${name}`} />
);

/**
 * Composition : une palette ou chaque section a son comportement. Des
 * preferences a cocher (multiple), un theme a choisir (single, radio), et
 * des actions qui ferment la palette. La recherche filtre les trois.
 */
export const CommandMenuSettings = () => {
	const [open, setOpen] = useState(false);
	const [prefs, setPrefs] = useState<Selection>(new Set(["sounds", "compact"]));
	const [theme, setTheme] = useState<Selection>(new Set(["system"]));

	return (
		<>
			<Button variant="outline" onPress={() => setOpen(true)}>
				<Icon name="ph--gear-six" />
				Quick settings
				<span className="ms-6 text-xs text-muted-foreground">⌘J</span>
			</Button>
			<CommandMenu isOpen={open} onOpenChange={setOpen} shortcut="j">
				<CommandMenuSearch placeholder="Search settings and actions" />
				<CommandMenuList>
					<CommandMenuSection
						label="Preferences"
						selectionMode="multiple"
						selectedKeys={prefs}
						onSelectionChange={setPrefs}
					>
						<CommandMenuItem
							id="sounds"
							indicator="checkbox"
							indicatorPosition="end"
						>
							<Icon name="ph--speaker-high" />
							<CommandMenuLabel>Interface sounds</CommandMenuLabel>
						</CommandMenuItem>
						<CommandMenuItem
							id="compact"
							indicator="checkbox"
							indicatorPosition="end"
						>
							<Icon name="ph--rows" />
							<CommandMenuLabel>Compact density</CommandMenuLabel>
						</CommandMenuItem>
						<CommandMenuItem
							id="motion"
							indicator="checkbox"
							indicatorPosition="end"
						>
							<Icon name="ph--sparkle" />
							<CommandMenuLabel>Reduce motion</CommandMenuLabel>
						</CommandMenuItem>
					</CommandMenuSection>
					<CommandMenuSection
						label="Theme"
						selectionMode="single"
						selectedKeys={theme}
						onSelectionChange={setTheme}
						disallowEmptySelection
					>
						{[
							{ id: "light", label: "Light", icon: "ph--sun" },
							{ id: "dark", label: "Dark", icon: "ph--moon" },
							{ id: "system", label: "System", icon: "ph--desktop" },
						].map((t) => (
							<CommandMenuItem
								key={t.id}
								id={t.id}
								indicator="radio"
								indicatorPosition="end"
							>
								<Icon name={t.icon} />
								<CommandMenuLabel>{t.label}</CommandMenuLabel>
							</CommandMenuItem>
						))}
					</CommandMenuSection>
					<CommandMenuSection label="Actions">
						<CommandMenuItem onAction={() => setOpen(false)}>
							<Icon name="ph--arrows-clockwise" />
							<CommandMenuLabel>Check for updates</CommandMenuLabel>
							<CommandMenuDescription>v2.4.1</CommandMenuDescription>
						</CommandMenuItem>
						<CommandMenuItem onAction={() => setOpen(false)}>
							<Icon name="ph--sign-out" />
							<CommandMenuLabel>Sign out</CommandMenuLabel>
							<CommandMenuShortcut keys="⇧⌘Q" />
						</CommandMenuItem>
					</CommandMenuSection>
				</CommandMenuList>
				<CommandMenuFooter>
					<span>
						<kbd>↑</kbd>
						<kbd>↓</kbd> Move
					</span>
					<span>
						<kbd>↵</kbd> Toggle
					</span>
					<span>
						<kbd>esc</kbd> Close
					</span>
				</CommandMenuFooter>
			</CommandMenu>
		</>
	);
};
