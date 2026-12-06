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
import { Tab, TabList, TabPanel, Tabs } from "@/components/jk/tabs";

const sections = [
	{ id: "overview", label: "Overview" },
	{ id: "analytics", label: "Analytics" },
	{ id: "reports", label: "Reports" },
	{ id: "notifications", label: "Notifications" },
	{ id: "integrations", label: "Integrations" },
];

/**
 * Composition responsive : un Select sur petit ecran, les onglets au-dela.
 * Les deux pilotent la meme cle, donc changer de taille garde la section.
 */
export const TabsResponsive = () => {
	const [key, setKey] = useState<Key>("analytics");
	return (
		<div className="w-full max-w-2xl @container">
			<Select
				selectedKey={key}
				onSelectionChange={(k) => k && setKey(k)}
				className="mb-4 flex flex-col gap-2 @lg:hidden"
			>
				<Label>Section</Label>
				<SelectTrigger />
				<SelectContent items={sections}>
					{(s) => <SelectItem id={s.id}>{s.label}</SelectItem>}
				</SelectContent>
			</Select>
			<Tabs selectedKey={key} onSelectionChange={setKey}>
				<TabList
					aria-label="Dashboard sections"
					items={sections}
					className="hidden @lg:flex"
				>
					{(s) => <Tab>{s.label}</Tab>}
				</TabList>
				{sections.map((s) => (
					<TabPanel
						key={s.id}
						id={s.id}
						className="rounded-(--radius-lg) border border-border p-4 text-sm text-muted-foreground"
					>
						{s.label} content.
					</TabPanel>
				))}
			</Tabs>
		</div>
	);
};
