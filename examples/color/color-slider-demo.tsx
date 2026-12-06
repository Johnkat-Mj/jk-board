"use client";

import { useState } from "react";
import { parseColor } from "react-aria-components";
import { ColorSlider } from "@/components/jk/color-slider";
import { ColorSwatch } from "@/components/jk/color-swatch";

export const ColorSliderDemo = () => {
	const [color, setColor] = useState(parseColor("rgba(99, 102, 241, 0.8)"));

	return (
		<div className="flex w-full max-w-sm items-start gap-6">
			<div className="flex flex-1 flex-col gap-4">
				{(["red", "green", "blue", "alpha"] as const).map((channel) => (
					<ColorSlider
						key={channel}
						channel={channel}
						value={color}
						onChange={setColor}
						label={color.getChannelName(channel, "en-US")}
						className="max-w-none"
					/>
				))}
			</div>
			<ColorSwatch color={color} size="xl" className="mt-6" />
		</div>
	);
};
