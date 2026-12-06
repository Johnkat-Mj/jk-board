"use client";

import { useState } from "react";
import type { Key } from "react-aria-components";
import { Button } from "@/components/jk/button";
import { Tab, TabList, TabPanel, Tabs } from "@/components/jk/tabs";

type File = { id: string; name: string };

/**
 * Onglets dynamiques, comme un editeur : on ouvre et ferme des fichiers.
 * La fermeture est dans le panneau (un onglet ne peut pas contenir d'autre
 * controle) ; fermer l'onglet actif selectionne son voisin.
 */
export const TabsDynamic = () => {
	const [files, setFiles] = useState<File[]>([
		{ id: "f1", name: "index.tsx" },
		{ id: "f2", name: "styles.css" },
	]);
	const [selected, setSelected] = useState<Key>("f1");
	const [next, setNext] = useState(1);

	const add = () => {
		const id = `new-${next}`;
		setFiles((f) => [...f, { id, name: `untitled-${next}.ts` }]);
		setNext(next + 1);
		setSelected(id);
	};
	const close = (id: string) => {
		const i = files.findIndex((f) => f.id === id);
		const rest = files.filter((f) => f.id !== id);
		setFiles(rest);
		if (rest.length) setSelected(rest[Math.max(0, i - 1)].id);
	};

	return (
		<div className="flex w-full max-w-lg flex-col gap-3">
			<div className="flex items-center justify-between">
				<p className="text-sm font-medium text-title-foreground">Editor</p>
				<Button variant="outline" size="xs" onPress={add}>
					<span aria-hidden="true" className="iconify ph--plus" />
					New file
				</Button>
			</div>
			{files.length === 0 ? (
				<p className="rounded-(--radius-ui) border border-dashed border-border py-8 text-center text-sm text-muted-foreground">
					No open file.
				</p>
			) : (
				<Tabs selectedKey={selected} onSelectionChange={setSelected}>
					<TabList
						aria-label="Open files"
						items={files}
						variant="pills"
						size="sm"
						className="overflow-x-auto"
					>
						{(f) => (
							<Tab className="font-mono">
								<span aria-hidden="true" className="iconify ph--file-code" />
								{f.name}
							</Tab>
						)}
					</TabList>
					{files.map((f) => (
						<TabPanel
							key={f.id}
							id={f.id}
							className="flex items-center justify-between gap-3 rounded-(--radius-ui) bg-muted/50 p-3"
						>
							<code className="text-sm">{`// ${f.name}`}</code>
							<Button size="xs" variant="ghost" onPress={() => close(f.id)}>
								<span aria-hidden="true" className="iconify ph--x" />
								Close
							</Button>
						</TabPanel>
					))}
				</Tabs>
			)}
		</div>
	);
};
