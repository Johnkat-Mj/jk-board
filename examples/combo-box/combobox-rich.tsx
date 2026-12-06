"use client";

import {
	ComboBox,
	ComboBoxContent,
	ComboBoxDescription,
	ComboBoxInput,
	ComboBoxItem,
	ComboBoxLabel,
	ComboBoxSection,
} from "@/components/jk/combo-box";
import { Label } from "@/components/jk/input";

const frameworks = [
	{
		group: "Full-stack",
		items: [
			{
				id: "start",
				name: "TanStack Start",
				note: "Type-safe routing, SSR",
				icon: "ph--lightning",
			},
			{
				id: "next",
				name: "Next.js",
				note: "React Server Components",
				icon: "ph--triangle",
			},
			{
				id: "remix",
				name: "React Router",
				note: "Loaders and actions",
				icon: "ph--path",
			},
		],
	},
	{
		group: "Client",
		items: [
			{
				id: "vite",
				name: "Vite + React",
				note: "SPA, fastest setup",
				icon: "ph--rocket-launch",
			},
			{
				id: "astro",
				name: "Astro",
				note: "Islands, content sites",
				icon: "ph--planet",
			},
		],
	},
];

/**
 * Sections, icones et descriptions. La coche se place a droite et sa place
 * est reservee : le texte ne bouge pas quand on selectionne.
 */
export const ComboboxRich = () => {
	return (
		<ComboBox
			defaultSelectedKey="start"
			className="flex max-w-sm flex-col gap-2"
		>
			<Label>Framework</Label>
			<ComboBoxInput placeholder="Search frameworks" />
			<ComboBoxContent
				renderEmptyState={() => (
					<p className="col-span-full px-3 py-4 text-center text-sm text-muted-foreground">
						No framework matches
					</p>
				)}
			>
				{frameworks.map((g) => (
					<ComboBoxSection key={g.group} title={g.group}>
						{g.items.map((f) => (
							<ComboBoxItem key={f.id} id={f.id} textValue={f.name}>
								<span
									data-slot="icon"
									aria-hidden="true"
									className={`iconify ${f.icon}`}
								/>
								<ComboBoxLabel>{f.name}</ComboBoxLabel>
								<ComboBoxDescription>{f.note}</ComboBoxDescription>
							</ComboBoxItem>
						))}
					</ComboBoxSection>
				))}
			</ComboBoxContent>
		</ComboBox>
	);
};
