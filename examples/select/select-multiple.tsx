"use client";

import { useState } from "react";
import type { Key } from "react-aria-components";
import { Label } from "@/components/jk/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "@/components/jk/select";

const channels = [
	{ id: "email", name: "Email" },
	{ id: "sms", name: "SMS" },
	{ id: "push", name: "Push notifications" },
	{ id: "slack", name: "Slack" },
	{ id: "webhook", name: "Webhook" },
];

/** Selection multiple : des cases a cocher, la liste reste ouverte. */
export const SelectMultiple = () => {
	const [value, setValue] = useState<Key[]>(["email", "slack"]);

	return (
		<Select
			selectionMode="multiple"
			value={value}
			onChange={(keys) => setValue(keys as Key[])}
			placeholder="No channel"
			className="flex w-full max-w-xs flex-col gap-2"
		>
			<Label>Notify via</Label>
			<SelectTrigger />
			<SelectContent
				items={channels}
				indicator="checkbox"
				indicatorPosition="start"
			>
				{(c) => <SelectItem id={c.id}>{c.name}</SelectItem>}
			</SelectContent>
		</Select>
	);
};
