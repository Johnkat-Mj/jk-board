"use client";

import { Tab, TabList, TabPanel, TabPanels, Tabs } from "@/components/jk/tabs";

/**
 * TabPanels anime le changement : la hauteur suit le panneau (ici de taille
 * tres differente) et le contenu fond. Desactive si l'utilisateur prefere
 * reduire les animations.
 */
export const TabsAnimated = () => {
	return (
		<Tabs className="w-full max-w-md">
			<TabList aria-label="Plan details">
				<Tab id="summary">
					Summary
				</Tab>
				<Tab id="features">
					Features
				</Tab>
				<Tab id="faq">
					FAQ
				</Tab>
			</TabList>
			<TabPanels>
				<TabPanel id="summary" className="text-sm text-muted-foreground">
					The Pro plan includes every component and block, for one team.
				</TabPanel>
				<TabPanel id="features">
					<ul className="flex flex-col gap-2 text-sm">
						{[
							"All 190+ components",
							"120+ blocks",
							"Figma kit",
							"Priority support",
							"Lifetime updates",
							"Commercial use",
						].map((f) => (
							<li key={f} className="flex items-center gap-2">
								<span
									aria-hidden="true"
									className="iconify ph--check-circle-fill text-success"
								/>
								{f}
							</li>
						))}
					</ul>
				</TabPanel>
				<TabPanel id="faq" className="flex flex-col gap-3 text-sm">
					<div>
						<p className="font-medium text-title-foreground">
							Can I use it for clients?
						</p>
						<p className="text-muted-foreground">
							Yes, as many projects as you like.
						</p>
					</div>
					<div>
						<p className="font-medium text-title-foreground">
							Is there a refund?
						</p>
						<p className="text-muted-foreground">
							Within 14 days, no questions asked.
						</p>
					</div>
				</TabPanel>
			</TabPanels>
		</Tabs>
	);
};
