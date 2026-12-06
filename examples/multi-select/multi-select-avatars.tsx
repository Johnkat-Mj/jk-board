"use client";

import { Avatar } from "@/components/jk/avatar";
import { Label } from "@/components/jk/input";
import {
	MultiSelect,
	MultiSelectContent,
	MultiSelectDescription,
	MultiSelectItem,
	MultiSelectLabel,
} from "@/components/jk/multi-select";

const people = [
	{
		id: "amina",
		name: "Amina Kabasele",
		email: "amina@northlight.dev",
		tint: "bg-sky-600",
	},
	{
		id: "jonas",
		name: "Jonas Mbala",
		email: "jonas@northlight.dev",
		tint: "bg-emerald-600",
	},
	{
		id: "sarah",
		name: "Sarah Ngoy",
		email: "sarah@northlight.dev",
		tint: "bg-violet-600",
	},
	{
		id: "mika",
		name: "Mika Penda",
		email: "mika@northlight.dev",
		tint: "bg-amber-600",
	},
	{
		id: "leo",
		name: "Léo Tshibangu",
		email: "leo@northlight.dev",
		tint: "bg-rose-600",
	},
	{
		id: "grace",
		name: "Grace Ilunga",
		email: "grace@northlight.dev",
		tint: "bg-teal-600",
	},
];

const initials = (name: string) =>
	name
		.split(" ")
		.map((part) => part[0])
		.join("");

/** Avatar et e-mail dans la liste ; l'etiquette ne garde que l'avatar et le nom. */
export const MultiSelectAvatars = () => {
	return (
		<MultiSelect
			className="w-full max-w-sm"
			defaultValue={["amina", "sarah"]}
			placeholder="Add reviewers"
			searchPlaceholder="Search people"
			renderTag={(item: (typeof people)[number]) => (
				<>
					<Avatar
						size="xs"
						text={initials(item.name)}
						className={`-ms-1.5 size-4 text-[0.5rem] text-white ${item.tint}`}
					/>
					{item.name}
				</>
			)}
		>
			<Label>Reviewers</Label>
			<MultiSelectContent items={people}>
				{(item) => (
					<MultiSelectItem id={item.id} textValue={item.name}>
						<Avatar
							size="xs"
							text={initials(item.name)}
							className={`text-white ${item.tint}`}
						/>
						<MultiSelectLabel>{item.name}</MultiSelectLabel>
						<MultiSelectDescription>{item.email}</MultiSelectDescription>
					</MultiSelectItem>
				)}
			</MultiSelectContent>
		</MultiSelect>
	);
};
