"use client";

import { useState } from "react";
import type { Selection } from "react-aria-components";
import { buttonVariants } from "@/components/jk/button";
import {
	Menu,
	MenuContent,
	MenuHeader,
	MenuItem,
	MenuSection,
	MenuSeparator,
	MenuTrigger,
} from "@/components/jk/menu";

/**
 * Selection is set per section: checkboxes in one, radios in another, plain
 * actions in a third.
 */
export const MenuSections = () => {
	const [columns, setColumns] = useState<Selection>(new Set(["name", "role"]));
	const [density, setDensity] = useState<Selection>(new Set(["comfortable"]));
	return (
		<Menu>
			<MenuTrigger className={buttonVariants({ variant: "outline" })}>
				Table options
			</MenuTrigger>
			<MenuContent popover={{ placement: "bottom start" }} className="min-w-56">
				<MenuSection
					selectionMode="multiple"
					selectedKeys={columns}
					onSelectionChange={setColumns}
				>
					<MenuHeader>Columns</MenuHeader>
					<MenuItem id="name">Name</MenuItem>
					<MenuItem id="role">Role</MenuItem>
					<MenuItem id="status">Status</MenuItem>
					<MenuItem id="joined">Joined</MenuItem>
				</MenuSection>
				<MenuSeparator />
				<MenuSection
					selectionMode="single"
					selectedKeys={density}
					onSelectionChange={setDensity}
					disallowEmptySelection
				>
					<MenuHeader>Density</MenuHeader>
					<MenuItem id="comfortable">Comfortable</MenuItem>
					<MenuItem id="compact">Compact</MenuItem>
				</MenuSection>
				<MenuSeparator />
				<MenuSection>
					<MenuItem>Reset to defaults</MenuItem>
				</MenuSection>
			</MenuContent>
		</Menu>
	);
};
