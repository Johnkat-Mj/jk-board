"use client";

import { useState } from "react";
import type { Selection } from "react-aria-components";
import { buttonVariants } from "@/components/jk/button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/jk/menu";

export const MenuRadio = () => {
	const [selected, setSelected] = useState<Selection>(new Set(["newest"]));
	return (
		<Menu>
			<MenuTrigger className={buttonVariants({ variant: "outline" })}>
				Sort by
			</MenuTrigger>
			<MenuContent
				popover={{ placement: "bottom start" }}
				selectionMode="single"
				selectedKeys={selected}
				onSelectionChange={setSelected}
				disallowEmptySelection
				className="min-w-48"
			>
				<MenuItem id="newest">Newest first</MenuItem>
				<MenuItem id="oldest">Oldest first</MenuItem>
				<MenuItem id="name">Name</MenuItem>
				<MenuItem id="size">Size</MenuItem>
			</MenuContent>
		</Menu>
	);
};
