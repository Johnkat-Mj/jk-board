"use client";

import { Label } from "@/components/jk/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "@/components/jk/select";

const fruits = ["Apple", "Banana", "Cherry", "Grape", "Mango"];

const variants = [
	{ label: "Check at end (default)", props: {} },
	{ label: "Check at start", props: { indicatorPosition: "start" as const } },
	{
		label: "Radio",
		props: { indicator: "radio" as const, indicatorPosition: "start" as const },
	},
	{ label: "Dot", props: { indicator: "dot" as const } },
	{
		label: "Custom mark",
		props: {
			indicatorIcon: (
				<span className="iconify ph--heart-fill size-3.5 text-rose-500" />
			),
		},
	},
	{ label: "None (color only)", props: { indicator: "none" as const } },
];

/**
 * Les reglages d'indicateur se posent sur SelectContent (ou sur un item). La
 * place est toujours reservee : ouvrir, parcourir et selectionner ne fait
 * jamais bouger le texte.
 */
export const SelectIndicators = () => {
	return (
		<div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
			{variants.map((v) => (
				<Select
					key={v.label}
					className="flex flex-col gap-2"
					defaultValue="Cherry"
				>
					<Label>{v.label}</Label>
					<SelectTrigger />
					<SelectContent {...v.props}>
						{fruits.map((f) => (
							<SelectItem key={f} id={f}>
								{f}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			))}
		</div>
	);
};
