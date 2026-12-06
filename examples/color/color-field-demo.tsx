"use client";

import { useState } from "react";
import { parseColor } from "react-aria-components";
import { ColorField } from "@/components/jk/color-field";
import { ColorSwatch } from "@/components/jk/color-swatch";

/** Le champ hex et trois champs par canal restent synchronises. */
export const ColorFieldDemo = () => {
	const [color, setColor] = useState(parseColor("#7c3aed"));

	return (
		<div className="flex w-full max-w-md flex-col gap-4">
			<ColorField
				label="Brand color"
				value={color}
				onChange={(next) => next && setColor(next)}
				prefix={<ColorSwatch color={color} size="sm" />}
				description="Hex, rgb() or a color name. Use ↑ ↓ to nudge."
			/>
			<div className="grid grid-cols-3 gap-3">
				{(["red", "green", "blue"] as const).map((channel) => (
					<ColorField
						key={channel}
						channel={channel}
						label={channel[0].toUpperCase() + channel.slice(1)}
						value={color}
						onChange={(next) => next && setColor(next)}
						size="sm"
					/>
				))}
			</div>
		</div>
	);
};
