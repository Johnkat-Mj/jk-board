"use client";

import { useState } from "react";
import { parseColor } from "react-aria-components";
import { ColorSlider } from "@/components/jk/color-slider";

/** Un mixeur HSL : trois curseurs verticaux, un par canal. */
export const ColorSliderVertical = () => {
	const [color, setColor] = useState(parseColor("hsl(160, 70%, 45%)"));

	return (
		<div className="flex items-end gap-5">
			{(["hue", "saturation", "lightness"] as const).map((channel) => (
				<div key={channel} className="flex flex-col items-center gap-2">
					<ColorSlider
						orientation="vertical"
						colorSpace="hsl"
						channel={channel}
						value={color}
						onChange={setColor}
						aria-label={channel}
					/>
					<span className="text-xs text-muted-foreground capitalize">
						{channel.slice(0, 3)}
					</span>
				</div>
			))}
			<div
				className="ms-2 h-48 w-24 rounded-(--radius-ui) shadow-inner"
				style={{ background: color.toString("css") }}
			/>
		</div>
	);
};
