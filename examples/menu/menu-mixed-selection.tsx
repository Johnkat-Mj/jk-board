"use client";

import { useState } from "react";
import type { Selection } from "react-aria-components";
import { buttonVariants } from "@/components/jk/button";
import {
	Menu,
	MenuContent,
	MenuItem,
	MenuSection,
	MenuSeparator,
	MenuTrigger,
} from "@/components/jk/menu";

/**
 * Chaque section a sa propre selection : des cases a cocher pour les
 * colonnes visibles, des radios pour le tri, et des actions sans selection.
 * Les trois cohabitent sans decalage.
 */
export const MenuMixedSelection = () => {
	const [columns, setColumns] = useState<Selection>(
		new Set(["name", "status", "owner"]),
	);
	const [sort, setSort] = useState<Selection>(new Set(["updated"]));

	return (
		<Menu>
			<MenuTrigger className={buttonVariants({ variant: "outline" })}>
				<span aria-hidden="true" className="iconify ph--sliders-horizontal" />
				Table options
			</MenuTrigger>
			<MenuContent placement="bottom start" className="min-w-56">
				<MenuSection
					label="Columns"
					selectionMode="multiple"
					selectedKeys={columns}
					onSelectionChange={setColumns}
				>
					<MenuItem id="name" indicator="checkbox">
						Name
					</MenuItem>
					<MenuItem id="status" indicator="checkbox">
						Status
					</MenuItem>
					<MenuItem id="owner" indicator="checkbox">
						Owner
					</MenuItem>
					<MenuItem id="due" indicator="checkbox">
						Due date
					</MenuItem>
				</MenuSection>
				<MenuSeparator />
				<MenuSection
					label="Sort by"
					selectionMode="single"
					selectedKeys={sort}
					onSelectionChange={setSort}
					disallowEmptySelection
				>
					<MenuItem id="updated" indicator="radio">
						Last updated
					</MenuItem>
					<MenuItem id="created" indicator="radio">
						Date created
					</MenuItem>
					<MenuItem id="alpha" indicator="radio">
						Name (A–Z)
					</MenuItem>
				</MenuSection>
				<MenuSeparator />
				<MenuSection>
					<MenuItem>Reset to defaults</MenuItem>
				</MenuSection>
			</MenuContent>
		</Menu>
	);
};
