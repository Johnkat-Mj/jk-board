"use client";

import { Badge } from "@/components/jk/badge";
import {
	GridList,
	GridListDescription,
	GridListItem,
} from "@/components/jk/grid-list";
import {
	Menu,
	MenuContent,
	MenuItem,
	MenuSeparator,
	MenuTrigger,
} from "@/components/jk/menu";

const members = [
	{ id: "ada", name: "Ada Lovelace", email: "ada@acme.dev", role: "Owner" },
	{ id: "grace", name: "Grace Hopper", email: "grace@acme.dev", role: "Admin" },
	{ id: "alan", name: "Alan Turing", email: "alan@acme.dev", role: "Member" },
	{
		id: "katherine",
		name: "Katherine Johnson",
		email: "kj@acme.dev",
		role: "Member",
	},
];

const initials = (name: string) =>
	name
		.split(" ")
		.map((part) => part[0])
		.join("");

/**
 * Chaque ligne porte un menu d'actions : les fleches parcourent les lignes,
 * Tab entre dans la ligne et atteint le menu.
 */
export const GridListDemo = () => {
	return (
		<GridList
			aria-label="Team members"
			items={members}
			selectionMode="multiple"
			defaultSelectedKeys={["grace"]}
			className="max-w-md"
		>
			{(member) => (
				<GridListItem textValue={member.name}>
					<span
						aria-hidden="true"
						className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-title-foreground"
					>
						{initials(member.name)}
					</span>
					<span className="min-w-0 flex-1">
						<span className="block truncate font-medium text-title-foreground">
							{member.name}
						</span>
						<GridListDescription>{member.email}</GridListDescription>
					</span>
					<Badge variant={member.role === "Owner" ? "default" : "secondary"}>
						{member.role}
					</Badge>
					<Menu>
						<MenuTrigger
							aria-label={`Actions for ${member.name}`}
							className="flex size-7 items-center justify-center rounded-(--radius-ui) text-muted-foreground data-hovered:bg-(--overlay-light)"
						>
							<span
								aria-hidden="true"
								className="iconify ph--dots-three-bold size-4"
							/>
						</MenuTrigger>
						<MenuContent placement="bottom end">
							<MenuItem>Change role</MenuItem>
							<MenuItem>Resend invite</MenuItem>
							<MenuSeparator />
							<MenuItem variant="destructive">Remove</MenuItem>
						</MenuContent>
					</Menu>
				</GridListItem>
			)}
		</GridList>
	);
};
