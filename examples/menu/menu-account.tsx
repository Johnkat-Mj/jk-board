"use client";

import { useState } from "react";
import type { Selection } from "react-aria-components";
import {
	Menu,
	MenuContent,
	MenuDescription,
	MenuHeader,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuSection,
	MenuSeparator,
	MenuShortcut,
	MenuSubMenu,
	MenuTrigger,
} from "@/components/jk/menu";

const Icon = ({ name }: { name: string }) => (
	<MenuIcon aria-hidden="true">
		<span className={`iconify ${name}`} />
	</MenuIcon>
);

/**
 * Composition complete : en-tete, icones, descriptions, raccourcis, lien,
 * item desactive, sous-menu avec selection, action destructive.
 */
export const MenuAccount = () => {
	const [theme, setTheme] = useState<Selection>(new Set(["system"]));

	return (
		<Menu>
			<MenuTrigger
				aria-label="Account"
				className="flex items-center gap-2 rounded-full p-0.5 pe-3 data-hovered:bg-(--overlay-light)"
			>
				<span
					aria-hidden="true"
					className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground"
				>
					MC
				</span>
				<span className="text-sm font-medium text-title-foreground">Maya</span>
			</MenuTrigger>
			<MenuContent placement="bottom end" className="min-w-64">
				<MenuHeader separator>
					<span className="block">Maya Chen</span>
					<span className="font-normal text-muted-foreground">
						maya@acme.dev
					</span>
				</MenuHeader>
				<MenuSection>
					<MenuItem href="#profile">
						<Icon name="ph--user" />
						<MenuLabel>Profile</MenuLabel>
						<MenuShortcut>⌘P</MenuShortcut>
					</MenuItem>
					<MenuItem>
						<Icon name="ph--credit-card" />
						<MenuLabel>Billing</MenuLabel>
						<MenuDescription>Pro plan · renews May 12</MenuDescription>
					</MenuItem>
					<MenuItem isDisabled>
						<Icon name="ph--users-three" />
						<MenuLabel>Team</MenuLabel>
						<MenuDescription>Available on Business</MenuDescription>
					</MenuItem>
				</MenuSection>
				<MenuSeparator />
				<MenuSubMenu>
					<MenuItem>
						<Icon name="ph--palette" />
						<MenuLabel>Theme</MenuLabel>
					</MenuItem>
					<MenuContent
						selectionMode="single"
						selectedKeys={theme}
						onSelectionChange={setTheme}
						disallowEmptySelection
						indicatorPosition="end"
						indicator="check"
						className="min-w-40"
					>
						<MenuItem id="light">
							<Icon name="ph--sun" />
							<MenuLabel>Light</MenuLabel>
						</MenuItem>
						<MenuItem id="dark">
							<Icon name="ph--moon" />
							<MenuLabel>Dark</MenuLabel>
						</MenuItem>
						<MenuItem id="system">
							<Icon name="ph--desktop" />
							<MenuLabel>System</MenuLabel>
						</MenuItem>
					</MenuContent>
				</MenuSubMenu>
				<MenuItem>
					<Icon name="ph--keyboard" />
					<MenuLabel>Keyboard shortcuts</MenuLabel>
					<MenuShortcut>?</MenuShortcut>
				</MenuItem>
				<MenuSeparator />
				<MenuItem variant="destructive">
					<Icon name="ph--sign-out" />
					<MenuLabel>Sign out</MenuLabel>
					<MenuShortcut>⇧⌘Q</MenuShortcut>
				</MenuItem>
			</MenuContent>
		</Menu>
	);
};
