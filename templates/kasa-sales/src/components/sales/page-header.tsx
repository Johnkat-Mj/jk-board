import { useState } from "react";
import type { Selection } from "react-aria-components";
import { Button } from "#/components/jk/button";
import {
	Menu,
	MenuContent,
	MenuItem,
	MenuLabel,
	MenuSection,
} from "#/components/jk/menu";
import { dataStamp, type FilterId, filters } from "#/data/sales";

/** Un filtre de page : icone, libelle, valeur courante, chevron. */
function FilterMenu({ id }: { id: FilterId }) {
	const filter = filters.find((f) => f.id === id);
	const [value, setValue] = useState(filter?.options[0] ?? "");
	if (!filter) return null;

	const onChange = (keys: Selection) => {
		const [next] = keys === "all" ? [] : [...keys];
		if (next) setValue(String(next));
	};

	return (
		<Menu>
			<Button
				variant="outline"
				size="xs"
				className="h-8 gap-1.5 px-2.5 text-[0.8125rem] font-normal"
			>
				<span
					aria-hidden="true"
					className={`iconify ${filter.icon} size-3.5 text-muted-foreground`}
				/>
				<span className="text-muted-foreground">{filter.label}</span>
				<span className="font-medium">{value}</span>
				<span
					aria-hidden="true"
					className="iconify tabler--chevron-down size-3.5 text-muted-foreground"
				/>
			</Button>
			<MenuContent popover={{ placement: "bottom start" }} className="min-w-48">
				<MenuSection
					aria-label={filter.label}
					selectionMode="single"
					selectedKeys={new Set([value])}
					onSelectionChange={onChange}
					disallowEmptySelection
				>
					{filter.options.map((option) => (
						<MenuItem key={option} id={option} textValue={option}>
							<MenuLabel>{option}</MenuLabel>
						</MenuItem>
					))}
				</MenuSection>
			</MenuContent>
		</Menu>
	);
}

/**
 * En-tete d'une vue : titre, perimetre et date des donnees, bouton d'export,
 * puis la barre de filtres, fermee par un filet.
 */
export function PageHeader({
	title,
	scope = "This quarter · Whole sales team",
	filterIds = ["period", "region", "team", "rep"],
}: {
	title: string;
	scope?: string;
	filterIds?: FilterId[];
}) {
	return (
		<>
			<div className="mb-4 flex items-end justify-between gap-4">
				<div className="min-w-0">
					<h1 className="text-[1.625rem] leading-8 font-medium tracking-[-0.02em] text-title-foreground">
						{title}
					</h1>
					<p className="mt-1 text-sm text-muted-foreground">
						{scope} · {dataStamp}
					</p>
				</div>
				<Button
					variant="outline"
					size="xs"
					className="h-8 shrink-0 px-3 text-[0.8125rem]"
				>
					<span
						aria-hidden="true"
						className="iconify tabler--download size-4 text-muted-foreground"
					/>
					Export
				</Button>
			</div>
			<div
				role="toolbar"
				aria-label="Page filters"
				className="mb-5 flex flex-wrap items-center gap-2 border-b border-border pb-5"
			>
				{filterIds.map((id) => (
					<FilterMenu key={id} id={id} />
				))}
			</div>
		</>
	);
}
