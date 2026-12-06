"use client";

import {
	GridList,
	GridListDescription,
	GridListItem,
} from "@/components/jk/grid-list";

const files = [
	{
		id: "brief",
		name: "Brand brief.pdf",
		meta: "2.4 MB · PDF",
		icon: "ph--file-pdf",
		tint: "text-rose-500 bg-rose-500/10",
	},
	{
		id: "deck",
		name: "Q3 review.key",
		meta: "18 MB · Slides",
		icon: "ph--presentation-chart",
		tint: "text-amber-500 bg-amber-500/10",
	},
	{
		id: "logo",
		name: "Logo.svg",
		meta: "12 KB · Vector",
		icon: "ph--bezier-curve",
		tint: "text-violet-500 bg-violet-500/10",
	},
	{
		id: "data",
		name: "Metrics.csv",
		meta: "340 KB · Sheet",
		icon: "ph--table",
		tint: "text-emerald-500 bg-emerald-500/10",
	},
	{
		id: "cover",
		name: "Cover.png",
		meta: "1.1 MB · Image",
		icon: "ph--image",
		tint: "text-sky-500 bg-sky-500/10",
	},
	{
		id: "notes",
		name: "Notes.md",
		meta: "4 KB · Text",
		icon: "ph--note",
		tint: "text-zinc-500 bg-zinc-500/10",
	},
];

/**
 * `layout="grid"` : des cartes, parcourues aux fleches dans les deux sens.
 * Cliquer selectionne ; double-clic ou Entree ouvre (`onAction`).
 */
export const GridListCards = () => {
	return (
		<GridList
			aria-label="Files"
			layout="grid"
			items={files}
			selectionMode="multiple"
			selectionBehavior="replace"
			onAction={(key) => alert(`Open ${key}`)}
			className="max-w-xl"
		>
			{(file) => (
				<GridListItem textValue={file.name}>
					<span
						aria-hidden="true"
						className={`flex aspect-[4/3] items-center justify-center rounded-(--radius-ui) ${file.tint}`}
					>
						<span className={`iconify ${file.icon} size-8`} />
					</span>
					<span className="min-w-0">
						<span className="block truncate font-medium text-title-foreground">
							{file.name}
						</span>
						<GridListDescription>{file.meta}</GridListDescription>
					</span>
				</GridListItem>
			)}
		</GridList>
	);
};
