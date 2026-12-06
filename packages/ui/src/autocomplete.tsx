"use client";

import {
	type AutocompleteProps,
	Autocomplete as RACAutocomplete,
	useFilter,
} from "react-aria-components/Autocomplete";

/**
 * Filtre une collection (Menu, ListBox, GridList, TagGroup, Table) a partir
 * d'un champ de recherche place dans le meme Autocomplete. Par defaut, le
 * filtre ignore la casse et les accents (« cafe » trouve « Café »).
 *
 * Avec un Menu ou un ListBox, les fleches parcourent la liste pendant que le
 * focus reste dans le champ (focus virtuel).
 */
export function Autocomplete({ filter, ...props }: AutocompleteProps) {
	const { contains } = useFilter({ sensitivity: "base" });
	return <RACAutocomplete filter={filter ?? contains} {...props} />;
}

export type { AutocompleteProps };
export { useFilter };
