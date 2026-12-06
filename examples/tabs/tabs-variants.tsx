"use client";

import type { TabsVariant } from "@/components/jk/tabs";
import { Tab, TabList, TabPanel, Tabs } from "@/components/jk/tabs";

const tabs = ["Overview", "Activity", "Settings"];
const variants: TabsVariant[] = ["underline", "pills", "segmented"];

/**
 * `variant` sur TabList : un trait sous la liste, un fond, ou un rail.
 * Dans les trois cas, l'indicateur glisse d'un onglet a l'autre.
 */
export const TabsVariants = () => {
	return (
		<div className="flex w-full max-w-md flex-col gap-8">
			{variants.map((variant) => (
				<div key={variant} className="flex flex-col gap-2">
					<p className="font-mono text-muted-foreground text-xs">{variant}</p>
					<Tabs className="gap-3">
						<TabList aria-label={`${variant} tabs`} variant={variant}>
							{tabs.map((t) => (
								<Tab key={t} id={t}>
									{t}
								</Tab>
							))}
						</TabList>
						{tabs.map((t) => (
							<TabPanel
								key={t}
								id={t}
								className="text-muted-foreground text-sm"
							>
								{t} panel
							</TabPanel>
						))}
					</Tabs>
				</div>
			))}
		</div>
	);
};
