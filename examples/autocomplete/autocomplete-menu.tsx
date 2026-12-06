"use client";

import { Menu as RACMenu } from "react-aria-components";
import { Autocomplete } from "@/components/jk/autocomplete";
import { buttonVariants } from "@/components/jk/button";
import {
	Menu,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuTrigger,
	menuContentStyles,
} from "@/components/jk/menu";
import { PopoverContent } from "@/components/jk/popover";
import { SearchField, SearchInput } from "@/components/jk/search-field";

const labels = [
	{ id: "bug", name: "Bug", color: "bg-rose-500" },
	{ id: "feature", name: "Feature", color: "bg-emerald-500" },
	{ id: "docs", name: "Documentation", color: "bg-sky-500" },
	{ id: "design", name: "Design", color: "bg-violet-500" },
	{ id: "perf", name: "Performance", color: "bg-amber-500" },
	{ id: "a11y", name: "Accessibility", color: "bg-teal-500" },
	{ id: "infra", name: "Infrastructure", color: "bg-zinc-500" },
];

/**
 * Un menu qu'on filtre en tapant : l'Autocomplete relie le champ au Menu.
 * Les fleches parcourent les items sans quitter le champ, Entree choisit.
 * Les etiquettes se cochent (selection multiple, cases a gauche).
 */
export const AutocompleteMenu = () => {
	return (
		<Menu>
			<MenuTrigger className={buttonVariants({ variant: "outline" })}>
				<span aria-hidden="true" className="iconify ph--tag" />
				Labels
			</MenuTrigger>
			<PopoverContent
				placement="bottom start"
				className="menu-surface flex w-64 flex-col p-0"
			>
				<Autocomplete>
					<SearchField autoFocus aria-label="Filter labels" className="p-1.5">
						<SearchInput placeholder="Filter labels…" size="sm" />
					</SearchField>
					<RACMenu
						items={labels}
						selectionMode="multiple"
						defaultSelectedKeys={["bug", "a11y"]}
						className={menuContentStyles({
							className: "max-h-64 border-t border-border p-1",
						})}
						renderEmptyState={() => (
							<p className="col-span-full px-3 py-4 text-center text-sm text-muted-foreground">
								No label found
							</p>
						)}
					>
						{(l) => (
							<MenuItem id={l.id} textValue={l.name} indicator="checkbox">
								<MenuIcon aria-hidden="true">
									<span className={`size-2.5 rounded-full ${l.color}`} />
								</MenuIcon>
								<MenuLabel>{l.name}</MenuLabel>
							</MenuItem>
						)}
					</RACMenu>
				</Autocomplete>
			</PopoverContent>
		</Menu>
	);
};
