"use client";

import { Badge } from "@/components/jk/badge";
import { Switch } from "@/components/jk/switch";
import { Tab, TabList, TabPanel, Tabs } from "@/components/jk/tabs";

const sections = [
	{ id: "general", label: "General", icon: "ph--gear-six" },
	{ id: "members", label: "Members", icon: "ph--users-three" },
	{ id: "billing", label: "Billing", icon: "ph--credit-card" },
	{ id: "security", label: "Security", icon: "ph--shield-check" },
];

/** Vertical, en pills : le menu d'une page de reglages. Fleches haut/bas pour naviguer. */
export const TabsVertical = () => {
	return (
		<Tabs orientation="vertical" className="min-h-48 w-full max-w-2xl">
			<TabList
				aria-label="Workspace settings"
				variant="pills"
				className="w-44 shrink-0"
			>
				{sections.map((s) => (
					<Tab key={s.id} id={s.id}>
						<span aria-hidden="true" className={`iconify ${s.icon}`} />
						{s.label}
					</Tab>
				))}
			</TabList>
			<TabPanel id="general" className="flex flex-1 flex-col gap-3">
				<h3 className="font-semibold text-title-foreground">General</h3>
				<Switch defaultSelected>Show workspace in search</Switch>
				<Switch>Allow guests</Switch>
			</TabPanel>
			<TabPanel id="members" className="flex-1">
				<h3 className="font-semibold text-title-foreground">Members</h3>
				<p className="mt-1 text-sm text-muted-foreground">
					12 people, 3 pending invites.
				</p>
			</TabPanel>
			<TabPanel id="billing" className="flex-1">
				<h3 className="flex items-center gap-2 font-semibold text-title-foreground">
					Billing <Badge variant="info">Pro</Badge>
				</h3>
				<p className="mt-1 text-sm text-muted-foreground">
					Renews on May 12 · $49 / month.
				</p>
			</TabPanel>
			<TabPanel id="security" className="flex flex-1 flex-col gap-3">
				<h3 className="font-semibold text-title-foreground">Security</h3>
				<Switch defaultSelected>Require two-factor authentication</Switch>
				<Switch>Single sign-on (SAML)</Switch>
			</TabPanel>
		</Tabs>
	);
};
