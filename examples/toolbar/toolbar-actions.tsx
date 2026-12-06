"use client";

import { useState } from "react";
import type { Selection } from "react-aria-components";
import { Button } from "@/components/jk/button";
import { GridList, GridListItem } from "@/components/jk/grid-list";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/jk/menu";
import { Toolbar, ToolbarSeparator } from "@/components/jk/toolbar";

const messages = [
	{ id: "1", from: "Stripe", subject: "Your payout is on its way" },
	{ id: "2", from: "Linear", subject: "3 issues assigned to you" },
	{ id: "3", from: "Figma", subject: "Maya commented on Onboarding" },
	{ id: "4", from: "GitHub", subject: "PR #482 was merged" },
];

/**
 * Composition : une barre d'actions qui depend de la selection d'une
 * GridList. Les actions se desactivent quand rien n'est selectionne.
 */
export const ToolbarActions = () => {
	const [selected, setSelected] = useState<Selection>(new Set());
	const count = selected === "all" ? messages.length : selected.size;
	const none = count === 0;

	return (
		<div className="flex w-full max-w-md flex-col gap-2">
			<Toolbar aria-label="Message actions" className="w-full">
				<span
					className="px-2 text-sm text-muted-foreground tabular-nums"
					aria-live="polite"
				>
					{none ? "No selection" : `${count} selected`}
				</span>
				<ToolbarSeparator className="ms-auto" />
				<Button size="sm" variant="ghost" isDisabled={none}>
					Archive
				</Button>
				<Button size="sm" variant="ghost" isDisabled={none}>
					Mark read
				</Button>
				<Menu>
					<MenuTrigger
						aria-label="More actions"
						isDisabled={none}
						className="flex size-8 items-center justify-center rounded-(--radius-ui) data-hovered:bg-(--overlay-light) data-disabled:opacity-50"
					>
						<span
							aria-hidden="true"
							className="iconify ph--dots-three-bold size-4"
						/>
					</MenuTrigger>
					<MenuContent placement="bottom end">
						<MenuItem>Snooze</MenuItem>
						<MenuItem>Move to…</MenuItem>
						<MenuItem variant="destructive">Delete</MenuItem>
					</MenuContent>
				</Menu>
			</Toolbar>
			<GridList
				aria-label="Inbox"
				items={messages}
				selectionMode="multiple"
				selectedKeys={selected}
				onSelectionChange={setSelected}
			>
				{(m) => (
					<GridListItem textValue={m.subject}>
						<span className="w-16 shrink-0 font-medium text-title-foreground">
							{m.from}
						</span>
						<span className="min-w-0 truncate text-muted-foreground">
							{m.subject}
						</span>
					</GridListItem>
				)}
			</GridList>
		</div>
	);
};
