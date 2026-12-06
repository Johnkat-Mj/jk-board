"use client";

import { useEffect, useState } from "react";
import { Loader } from "@/components/jk/loader";
import { Tab, TabList, TabPanel, Tabs } from "@/components/jk/tabs";

function Report({ name }: { name: string }) {
	const [ready, setReady] = useState(false);
	useEffect(() => {
		const t = setTimeout(() => setReady(true), 800);
		return () => clearTimeout(t);
	}, []);
	return ready ? (
		<p className="text-sm text-muted-foreground">{name} report loaded.</p>
	) : (
		<div className="flex items-center gap-2 text-sm text-muted-foreground">
			<Loader className="size-4" aria-label={`Loading ${name}`} /> Loading{" "}
			{name}…
		</div>
	);
}

/**
 * `keyboardActivation="manual"` : les fleches deplacent le focus sans changer
 * d'onglet ; Entree ou Espace active. Utile quand chaque panneau est couteux
 * a charger.
 */
export const TabsManual = () => {
	return (
		<Tabs keyboardActivation="manual" className="w-full max-w-md">
			<TabList aria-label="Reports" variant="pills">
				<Tab id="revenue">Revenue</Tab>
				<Tab id="churn">Churn</Tab>
				<Tab id="cohorts">Cohorts</Tab>
			</TabList>
			<TabPanel id="revenue">
				<Report name="Revenue" />
			</TabPanel>
			<TabPanel id="churn">
				<Report name="Churn" />
			</TabPanel>
			<TabPanel id="cohorts">
				<Report name="Cohorts" />
			</TabPanel>
		</Tabs>
	);
};
