"use client";

import { Label } from "@/components/jk/input";
import {
	Select,
	SelectContent,
	SelectDescription,
	SelectItem,
	SelectLabel,
	SelectTrigger,
} from "@/components/jk/select";

const people = [
	{ id: "maya", name: "Maya Chen", role: "Design lead", tint: "bg-rose-500" },
	{ id: "leo", name: "Léo Martin", role: "Frontend", tint: "bg-sky-500" },
	{ id: "amara", name: "Amara Okafor", role: "Product", tint: "bg-amber-500" },
	{
		id: "jon",
		name: "Jon Park",
		role: "Backend · on leave",
		tint: "bg-emerald-500",
		disabled: true,
	},
];

/**
 * Items riches : pastille, libelle et description. L'indicateur s'aligne sur
 * la premiere ligne, meme quand l'item a deux lignes.
 */
export const SelectRich = () => {
	return (
		<Select
			placeholder="Unassigned"
			defaultValue="leo"
			disabledKeys={people.filter((p) => p.disabled).map((p) => p.id)}
			className="flex w-full max-w-xs flex-col gap-2"
		>
			<Label>Assignee</Label>
			<SelectTrigger />
			<SelectContent items={people}>
				{(p) => (
					<SelectItem id={p.id} textValue={p.name}>
						<span
							data-slot="icon"
							aria-hidden="true"
							className={`flex size-5 items-center justify-center rounded-full text-[0.625rem] font-semibold text-white ${p.tint}`}
						>
							{p.name[0]}
						</span>
						<SelectLabel>{p.name}</SelectLabel>
						<SelectDescription>{p.role}</SelectDescription>
					</SelectItem>
				)}
			</SelectContent>
		</Select>
	);
};
