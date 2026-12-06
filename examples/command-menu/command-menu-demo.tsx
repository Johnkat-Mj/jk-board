"use client";

import { useState } from "react";
import { Button } from "@/components/jk/button";
import {
	CommandMenu,
	CommandMenuFooter,
	CommandMenuItem,
	CommandMenuLabel,
	CommandMenuList,
	CommandMenuSearch,
	CommandMenuSection,
	CommandMenuShortcut,
} from "@/components/jk/command-menu";

const goTo = [
	{ id: "home", label: "Home", icon: "ph--house", keys: "GH" },
	{ id: "inbox", label: "Inbox", icon: "ph--tray", keys: "GI" },
	{ id: "projects", label: "Projects", icon: "ph--folder", keys: "GP" },
	{ id: "reports", label: "Reports", icon: "ph--chart-bar", keys: "GR" },
	{ id: "settings", label: "Settings", icon: "ph--gear", keys: "GS" },
];

const actions = [
	{ id: "new", label: "New project", icon: "ph--plus", keys: "C" },
	{ id: "invite", label: "Invite teammate", icon: "ph--user-plus", keys: "I" },
	{ id: "theme", label: "Toggle theme", icon: "ph--moon", keys: "T" },
];

export const CommandMenuDemo = () => {
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);
	return (
		<>
			<Button variant="outline" onPress={() => setOpen(true)}>
				<span data-slot="icon" className="iconify ph--magnifying-glass" />
				Search or jump to
				<span className="ml-6 text-xs text-muted-foreground">⌘/</span>
			</Button>
			<CommandMenu isOpen={open} onOpenChange={setOpen} shortcut="/">
				<CommandMenuSearch placeholder="Search pages and actions" />
				<CommandMenuList>
					<CommandMenuSection label="Go to">
						{goTo.map((item) => (
							<CommandMenuItem key={item.id} id={item.id} onAction={close}>
								<span data-slot="icon" className={`iconify ${item.icon}`} />
								<CommandMenuLabel>{item.label}</CommandMenuLabel>
								<CommandMenuShortcut keys={item.keys} />
							</CommandMenuItem>
						))}
					</CommandMenuSection>
					<CommandMenuSection label="Actions">
						{actions.map((item) => (
							<CommandMenuItem key={item.id} id={item.id} onAction={close}>
								<span data-slot="icon" className={`iconify ${item.icon}`} />
								<CommandMenuLabel>{item.label}</CommandMenuLabel>
								<CommandMenuShortcut keys={item.keys} />
							</CommandMenuItem>
						))}
					</CommandMenuSection>
				</CommandMenuList>
				<CommandMenuFooter>
					<span>
						<kbd>↑</kbd>
						<kbd>↓</kbd> Move
					</span>
					<span>
						<kbd>↵</kbd> Open
					</span>
				</CommandMenuFooter>
			</CommandMenu>
		</>
	);
};
