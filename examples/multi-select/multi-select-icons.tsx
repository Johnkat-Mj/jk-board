"use client";

import { Label } from "@/components/jk/input";
import {
	MultiSelect,
	MultiSelectContent,
	MultiSelectIcon,
	MultiSelectItem,
	MultiSelectLabel,
} from "@/components/jk/multi-select";

const channels = [
	{ id: "email", name: "Email", icon: "ph--envelope-simple" },
	{ id: "sms", name: "SMS", icon: "ph--chat-text" },
	{ id: "push", name: "Push notifications", icon: "ph--bell-simple" },
	{ id: "slack", name: "Slack", icon: "ph--slack-logo" },
	{ id: "webhook", name: "Webhook", icon: "ph--webhooks-logo" },
];

/** Une icone dans l'option et dans l'etiquette, via `renderTag`. */
export const MultiSelectIcons = () => {
	return (
		<MultiSelect
			className="w-full max-w-sm"
			defaultValue={["email", "slack"]}
			placeholder="No channel"
			isSearchable={false}
			renderTag={(item: (typeof channels)[number]) => (
				<>
					<span
						data-slot="icon"
						aria-hidden="true"
						className={`iconify ${item.icon}`}
					/>
					{item.name}
				</>
			)}
		>
			<Label>Notify via</Label>
			<MultiSelectContent items={channels}>
				{(item) => (
					<MultiSelectItem id={item.id} textValue={item.name}>
						<MultiSelectIcon aria-hidden="true">
							<span className={`iconify size-4 ${item.icon}`} />
						</MultiSelectIcon>
						<MultiSelectLabel>{item.name}</MultiSelectLabel>
					</MultiSelectItem>
				)}
			</MultiSelectContent>
		</MultiSelect>
	);
};
