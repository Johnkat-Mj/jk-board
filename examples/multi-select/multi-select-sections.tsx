"use client";

import { Label } from "@/components/jk/input";
import {
	MultiSelect,
	MultiSelectContent,
	MultiSelectItem,
	MultiSelectSection,
} from "@/components/jk/multi-select";

const scopes = [
	{
		id: "projects",
		name: "Projects",
		children: [
			{ id: "projects:read", name: "projects:read" },
			{ id: "projects:write", name: "projects:write" },
			{ id: "projects:delete", name: "projects:delete" },
		],
	},
	{
		id: "billing",
		name: "Billing",
		children: [
			{ id: "invoices:read", name: "invoices:read" },
			{ id: "invoices:write", name: "invoices:write" },
		],
	},
	{
		id: "members",
		name: "Members",
		children: [
			{ id: "members:read", name: "members:read" },
			{ id: "members:invite", name: "members:invite" },
		],
	},
];

/**
 * Des sections : `items` recoit les groupes, chaque section rend ses enfants.
 * La recherche filtre a travers les groupes et masque ceux qui se vident.
 */
export const MultiSelectSections = () => {
	return (
		<MultiSelect
			className="w-full max-w-sm"
			defaultValue={["projects:read", "invoices:read"]}
			placeholder="No scope"
			searchPlaceholder="Search scopes"
		>
			<Label>API key scopes</Label>
			<MultiSelectContent items={scopes}>
				{(group) => (
					<MultiSelectSection
						id={group.id}
						title={group.name}
						items={group.children}
					>
						{(item) => (
							<MultiSelectItem id={item.id} className="font-mono">
								{item.name}
							</MultiSelectItem>
						)}
					</MultiSelectSection>
				)}
			</MultiSelectContent>
		</MultiSelect>
	);
};
