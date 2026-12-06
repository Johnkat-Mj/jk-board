"use client";

import { Tab, TabCount, TabList, TabPanel, Tabs } from "@/components/jk/tabs";

const tabs = [
	{ id: "open", label: "Open", icon: "ph--git-pull-request", count: 24 },
	{ id: "review", label: "In review", icon: "ph--eye", count: 5 },
	{ id: "merged", label: "Merged", icon: "ph--git-merge", count: 312 },
	{
		id: "archived",
		label: "Archived",
		icon: "ph--archive",
		count: 0,
		disabled: true,
	},
];

/**
 * Icones et compteurs. `TabCount` fait partie du nom de l'onglet
 * (« Open 24 ») ; l'onglet desactive est saute par les fleches.
 */
export const TabsIconsBadges = () => {
	return (
		<Tabs
			defaultSelectedKey="review"
			disabledKeys={tabs.filter((t) => t.disabled).map((t) => t.id)}
			className="w-full max-w-xl"
		>
			<TabList aria-label="Pull requests" items={tabs}>
				{(t) => (
					<Tab>
						<span aria-hidden="true" className={`iconify ${t.icon}`} />
						{t.label}
						<TabCount>{t.count}</TabCount>
					</Tab>
				)}
			</TabList>
			{tabs.map((t) => (
				<TabPanel
					key={t.id}
					id={t.id}
					className="text-muted-foreground text-sm"
				>
					{t.count} pull requests {t.label.toLowerCase()}.
				</TabPanel>
			))}
		</Tabs>
	);
};
