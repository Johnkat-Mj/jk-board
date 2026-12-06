"use client";

import { ListBox, Select } from "react-aria-components";
import { Autocomplete } from "@/components/jk/autocomplete";
import { Label } from "@/components/jk/input";
import { PopoverContent } from "@/components/jk/popover";
import { SearchField, SearchInput } from "@/components/jk/search-field";
import { SelectItem, SelectTrigger } from "@/components/jk/select";

const languages = [
	"Bash",
	"C",
	"C#",
	"C++",
	"Clojure",
	"Dart",
	"Elixir",
	"Go",
	"Haskell",
	"Java",
	"JavaScript",
	"Kotlin",
	"Lua",
	"OCaml",
	"PHP",
	"Python",
	"Ruby",
	"Rust",
	"Scala",
	"Swift",
	"TypeScript",
	"Zig",
].map((name) => ({ id: name, name }));

/**
 * Composition : un Select dont la liste se filtre. L'Autocomplete relie le
 * champ de recherche a la ListBox ; les fleches parcourent les options
 * pendant que le focus reste dans le champ.
 */
export const SelectSearchable = () => {
	return (
		<Select defaultValue="Rust" className="flex w-full max-w-xs flex-col gap-2">
			<Label>Language</Label>
			<SelectTrigger />
			<PopoverContent className="menu-surface flex w-(--trigger-width) flex-col overflow-hidden p-0">
				<Autocomplete>
					{/* Le champ fait partie de la liste : pas de bordure ni d'anneau a
					    lui, un simple filet le separe des options. */}
					<SearchField
						autoFocus
						aria-label="Search languages"
						className="border-b border-border"
					>
						<SearchInput
							placeholder="Search languages"
							variant="unstyled"
							size="sm"
							groupClass="border-0 bg-transparent shadow-none"
						/>
					</SearchField>
					<ListBox
						items={languages}
						className="grid max-h-64 grid-cols-[auto_1fr] gap-y-0.5 overflow-y-auto p-1 outline-hidden"
						renderEmptyState={() => (
							<p className="col-span-full px-3 py-4 text-center text-sm text-muted-foreground">
								No language found
							</p>
						)}
					>
						{(l) => <SelectItem id={l.id}>{l.name}</SelectItem>}
					</ListBox>
				</Autocomplete>
			</PopoverContent>
		</Select>
	);
};
