"use client";

import { ColorSwatch } from "@/components/jk/color-swatch";

const palette = [
	{ name: "Ink", color: "#18181b" },
	{ name: "Ocean", color: "#0ea5e9" },
	{ name: "Moss", color: "#16a34a" },
	{ name: "Amber", color: "#f59e0b" },
	{ name: "Coral", color: "#f43f5e" },
	{ name: "Coral 40%", color: "rgba(244, 63, 94, 0.4)" },
];

export const ColorSwatchDemo = () => {
	return (
		<div className="grid grid-cols-3 gap-x-6 gap-y-4 sm:grid-cols-6">
			{palette.map(({ name, color }) => (
				<figure key={name} className="flex flex-col items-center gap-2">
					<ColorSwatch color={color} colorName={name} size="xl" />
					<figcaption className="text-center text-xs">
						<span className="block font-medium text-title-foreground">
							{name}
						</span>
						<span className="font-mono text-muted-foreground">{color}</span>
					</figcaption>
				</figure>
			))}
		</div>
	);
};
