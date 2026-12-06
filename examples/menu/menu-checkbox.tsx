"use client";

import { useState } from "react";
import type { Selection } from "react-aria-components";
import { buttonVariants } from "@/components/jk/button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/jk/menu";

export const MenuCheckbox = () => {
	const [selected, setSelected] = useState<Selection>(
		new Set(["toolbar", "status"]),
	);
	return (
		<Menu>
			<MenuTrigger className={buttonVariants({ variant: "outline" })}>
				View
			</MenuTrigger>
			<MenuContent
				popover={{ placement: "bottom start" }}
				selectionMode="multiple"
				selectedKeys={selected}
				onSelectionChange={setSelected}
				className="min-w-48"
			>
				<MenuItem id="toolbar">Toolbar</MenuItem>
				<MenuItem id="status">Status bar</MenuItem>
				<MenuItem id="sidebar">Sidebar</MenuItem>
				<MenuItem id="minimap">Minimap</MenuItem>
			</MenuContent>
		</Menu>
	);
};
