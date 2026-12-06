"use client";

import { Label } from "@/components/jk/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectSection,
	SelectTrigger,
} from "@/components/jk/select";

const zones = [
	{ region: "Europe", items: ["Lisbon", "Paris", "Berlin", "Kyiv"] },
	{ region: "Africa", items: ["Dakar", "Lagos", "Kinshasa", "Nairobi"] },
	{ region: "Americas", items: ["New York", "Mexico City", "São Paulo"] },
];

/** Des sections titrees, et la coche a gauche pour une liste longue. */
export const SelectSections = () => {
	return (
		<Select
			defaultValue="Kinshasa"
			className="flex w-full max-w-xs flex-col gap-2"
		>
			<Label>Time zone</Label>
			<SelectTrigger />
			<SelectContent indicatorPosition="start">
				{zones.map((z) => (
					<SelectSection key={z.region} title={z.region}>
						{z.items.map((city) => (
							<SelectItem key={city} id={city}>
								{city}
							</SelectItem>
						))}
					</SelectSection>
				))}
			</SelectContent>
		</Select>
	);
};
