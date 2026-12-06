"use client";

import { useMemo, useState } from "react";
import type { Selection, SortDescriptor } from "react-aria-components";
import { Badge } from "@/components/jk/badge";
import { Button } from "@/components/jk/button";
import {
	Menu,
	MenuContent,
	MenuItem,
	MenuSeparator,
	MenuTrigger,
} from "@/components/jk/menu";
import {
	Table,
	TableCell,
	TableColumn,
	TableColumns,
	TableRow,
	TableRows,
} from "@/components/jk/table";

type User = {
	id: string;
	name: string;
	email: string;
	role: "Owner" | "Admin" | "Member" | "Viewer";
	status: "Active" | "Invited" | "Suspended";
	lastSeen: number; // minutes
};

const initial: User[] = [
	{
		id: "u1",
		name: "Maya Chen",
		email: "maya@acme.dev",
		role: "Owner",
		status: "Active",
		lastSeen: 2,
	},
	{
		id: "u2",
		name: "Léo Martin",
		email: "leo@acme.dev",
		role: "Admin",
		status: "Active",
		lastSeen: 45,
	},
	{
		id: "u3",
		name: "Amara Okafor",
		email: "amara@acme.dev",
		role: "Member",
		status: "Invited",
		lastSeen: 4320,
	},
	{
		id: "u4",
		name: "Jon Park",
		email: "jon@acme.dev",
		role: "Member",
		status: "Suspended",
		lastSeen: 20160,
	},
	{
		id: "u5",
		name: "Sofia Álvarez",
		email: "sofia@acme.dev",
		role: "Viewer",
		status: "Active",
		lastSeen: 180,
	},
	{
		id: "u6",
		name: "Kenji Watanabe",
		email: "kenji@acme.dev",
		role: "Admin",
		status: "Active",
		lastSeen: 15,
	},
];

const statusStyle = {
	Active: "bg-success",
	Invited: "bg-warning",
	Suspended: "bg-destructive",
} as const;

const ago = (min: number) =>
	min < 60
		? `${min} min`
		: min < 1440
			? `${Math.round(min / 60)} h`
			: `${Math.round(min / 1440)} d`;

/**
 * Cas reel : gestion des membres. Tri sur plusieurs colonnes, selection
 * multiple avec actions groupees, menu d'actions par ligne. Le proprietaire
 * ne peut pas etre selectionne (`disabledKeys`).
 */
export const TableUsers = () => {
	const [users, setUsers] = useState(initial);
	const [selected, setSelected] = useState<Selection>(new Set());
	const [sort, setSort] = useState<SortDescriptor>({
		column: "name",
		direction: "ascending",
	});

	const sorted = useMemo(() => {
		const key = sort.column as keyof User;
		return [...users].sort((a, b) => {
			const cmp =
				typeof a[key] === "number"
					? (a[key] as number) - (b[key] as number)
					: String(a[key]).localeCompare(String(b[key]));
			return sort.direction === "descending" ? -cmp : cmp;
		});
	}, [users, sort]);

	const count = selected === "all" ? users.length - 1 : selected.size;
	const remove = (ids: Set<string>) => {
		setUsers((list) => list.filter((u) => !ids.has(u.id)));
		setSelected(new Set());
	};

	return (
		<div className="flex w-full flex-col gap-3">
			<div className="flex min-h-9 items-center justify-between gap-2">
				<p className="text-sm text-muted-foreground" aria-live="polite">
					{count ? `${count} selected` : `${users.length} members`}
				</p>
				{count > 0 && (
					<div className="flex gap-2">
						<Button size="sm" variant="outline">
							Change role
						</Button>
						<Button
							size="sm"
							variant="destructive"
							onPress={() =>
								remove(
									selected === "all"
										? new Set(
												users
													.filter((u) => u.role !== "Owner")
													.map((u) => u.id),
											)
										: (selected as Set<string>),
								)
							}
						>
							Remove
						</Button>
					</div>
				)}
			</div>
			<Table
				aria-label="Team members"
				selectionMode="multiple"
				selectedKeys={selected}
				onSelectionChange={setSelected}
				sortDescriptor={sort}
				onSortChange={setSort}
				disabledKeys={users.filter((u) => u.role === "Owner").map((u) => u.id)}
				hoverable
			>
				<TableColumns>
					<TableColumn id="name" isRowHeader allowsSorting>
						Member
					</TableColumn>
					<TableColumn id="role" allowsSorting>
						Role
					</TableColumn>
					<TableColumn id="status" allowsSorting>
						Status
					</TableColumn>
					<TableColumn
						id="lastSeen"
						allowsSorting
						className="whitespace-nowrap"
					>
						Last seen
					</TableColumn>
					<TableColumn>
						<span className="sr-only">Actions</span>
					</TableColumn>
				</TableColumns>
				<TableRows items={sorted}>
					{(u) => (
						<TableRow id={u.id}>
							<TableCell>
								<div className="flex items-center gap-3">
									<span
										aria-hidden="true"
										className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-title-foreground"
									>
										{u.name
											.split(" ")
											.map((p) => p[0])
											.join("")}
									</span>
									<div className="min-w-0">
										<p className="truncate font-medium text-title-foreground">
											{u.name}
										</p>
										<p className="truncate text-xs text-muted-foreground">
											{u.email}
										</p>
									</div>
								</div>
							</TableCell>
							<TableCell>
								<Badge variant={u.role === "Owner" ? "default" : "secondary"}>
									{u.role}
								</Badge>
							</TableCell>
							<TableCell>
								<span className="inline-flex items-center gap-2 whitespace-nowrap">
									<span
										aria-hidden="true"
										className={`size-2 rounded-full ${statusStyle[u.status]}`}
									/>
									{u.status}
								</span>
							</TableCell>
							<TableCell className="whitespace-nowrap text-muted-foreground tabular-nums">
								{ago(u.lastSeen)}
							</TableCell>
							<TableCell align="right">
								<Menu>
									<MenuTrigger
										aria-label={`Actions for ${u.name}`}
										className="inline-flex size-8 items-center justify-center rounded-(--radius-ui) text-muted-foreground data-hovered:bg-(--overlay-light)"
									>
										<span
											aria-hidden="true"
											className="iconify ph--dots-three-bold size-4"
										/>
									</MenuTrigger>
									<MenuContent placement="bottom end">
										<MenuItem>View profile</MenuItem>
										<MenuItem isDisabled={u.status !== "Invited"}>
											Resend invite
										</MenuItem>
										<MenuSeparator />
										<MenuItem
											variant="destructive"
											isDisabled={u.role === "Owner"}
											onAction={() => remove(new Set([u.id]))}
										>
											Remove
										</MenuItem>
									</MenuContent>
								</Menu>
							</TableCell>
						</TableRow>
					)}
				</TableRows>
			</Table>
		</div>
	);
};
