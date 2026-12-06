"use client";

import { Description, Label } from "@/components/jk/input";
import {
	MultiSelect,
	MultiSelectContent,
	MultiSelectDescription,
	MultiSelectItem,
	MultiSelectLabel,
} from "@/components/jk/multi-select";

const events = [
	{
		id: "deploy.failed",
		name: "Deploy failed",
		hint: "A production deploy exits with an error",
	},
	{
		id: "deploy.succeeded",
		name: "Deploy succeeded",
		hint: "A production deploy goes live",
	},
	{
		id: "incident.opened",
		name: "Incident opened",
		hint: "An on-call alert is acknowledged",
	},
	{
		id: "invoice.paid",
		name: "Invoice paid",
		hint: "A customer settles an invoice",
	},
	{
		id: "member.invited",
		name: "Member invited",
		hint: "Someone is added to the workspace",
	},
];

/** Libelle et description : l'option garde son explication, l'etiquette son nom. */
export const MultiSelectWithLabel = () => {
	return (
		<MultiSelect
			className="w-full max-w-sm"
			defaultValue={["deploy.failed", "incident.opened"]}
			placeholder="Choose events"
			searchPlaceholder="Search events"
		>
			<Label>Webhook events</Label>
			<Description>
				We send a POST request when one of these happens.
			</Description>
			<MultiSelectContent items={events}>
				{(item) => (
					<MultiSelectItem id={item.id} textValue={item.name}>
						<MultiSelectLabel>{item.name}</MultiSelectLabel>
						<MultiSelectDescription>{item.hint}</MultiSelectDescription>
					</MultiSelectItem>
				)}
			</MultiSelectContent>
		</MultiSelect>
	);
};
