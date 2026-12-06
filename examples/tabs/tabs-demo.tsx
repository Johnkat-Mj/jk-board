"use client";

import { Button } from "@/components/jk/button";
import { Input } from "@/components/jk/input";
import { Switch } from "@/components/jk/switch";
import { Tab, TabList, TabPanel, Tabs } from "@/components/jk/tabs";

/** Reglages de compte : fleches pour changer d'onglet, Tab pour entrer dans le panneau. */
export const TabsDemo = () => {
	return (
		<Tabs className="w-full max-w-md">
			<TabList aria-label="Account settings">
				<Tab id="profile">Profile</Tab>
				<Tab id="password">Password</Tab>
				<Tab id="notifications">Notifications</Tab>
			</TabList>
			<TabPanel id="profile" className="flex flex-col gap-4">
				<p className="text-muted-foreground text-sm">
					How other people see you in the workspace.
				</p>
				<Input label="Display name" defaultValue="Maya Chen" />
				<Input label="Email" type="email" defaultValue="maya@acme.dev" />
				<Button size="sm" className="self-start">
					Save profile
				</Button>
			</TabPanel>
			<TabPanel id="password" className="flex flex-col gap-4">
				<p className="text-muted-foreground text-sm">
					Use at least 12 characters. You stay signed in on this device.
				</p>
				<Input label="Current password" type="password" />
				<Input label="New password" type="password" />
				<Button size="sm" className="self-start">
					Update password
				</Button>
			</TabPanel>
			<TabPanel id="notifications" className="flex flex-col gap-3">
				<p className="text-muted-foreground text-sm">
					Choose what we email you about.
				</p>
				<Switch defaultSelected>Product updates</Switch>
				<Switch>Weekly digest</Switch>
				<Switch defaultSelected>Security alerts</Switch>
			</TabPanel>
		</Tabs>
	);
};
