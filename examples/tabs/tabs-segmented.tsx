"use client";

import { Button } from "@/components/jk/button";
import { Input } from "@/components/jk/input";
import { Tab, TabList, TabPanel, Tabs } from "@/components/jk/tabs";

/**
 * Segmented, sur toute la largeur (`w-full`) : les onglets se partagent la
 * place. Chaque panneau est une carte.
 */
export const TabsSegmented = () => {
	return (
		<Tabs className="w-full max-w-sm gap-3">
			<TabList aria-label="Account" variant="segmented" className="w-full">
				<Tab id="account">Account</Tab>
				<Tab id="password">Password</Tab>
			</TabList>
			<TabPanel
				id="account"
				className="flex flex-col gap-4 rounded-(--radius-card,var(--radius-ui)) border border-border bg-card p-5"
			>
				<div>
					<h3 className="font-semibold text-title-foreground">Account</h3>
					<p className="text-muted-foreground text-sm">
						Changes are saved when you press Save.
					</p>
				</div>
				<Input label="Name" defaultValue="Maya Chen" />
				<Input label="Username" defaultValue="@maya" />
				<Button size="sm" className="self-start">
					Save changes
				</Button>
			</TabPanel>
			<TabPanel
				id="password"
				className="flex flex-col gap-4 rounded-(--radius-card,var(--radius-ui)) border border-border bg-card p-5"
			>
				<div>
					<h3 className="font-semibold text-title-foreground">Password</h3>
					<p className="text-muted-foreground text-sm">
						After saving, other sessions are signed out.
					</p>
				</div>
				<Input label="Current password" type="password" />
				<Input label="New password" type="password" />
				<Button size="sm" className="self-start">
					Save password
				</Button>
			</TabPanel>
		</Tabs>
	);
};
