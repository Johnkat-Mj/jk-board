"use client";

import { useState } from "react";
import { parseColor } from "react-aria-components";
import { ColorArea } from "@/components/jk/color-area";
import { ColorWheel } from "@/components/jk/color-wheel";

/**
 * Composition : la ColorArea au centre de la roue. Les deux partagent la meme
 * valeur — la roue regle la teinte, la surface la saturation et la luminosite.
 */
export const ColorWheelDemo = () => {
	const [color, setColor] = useState(parseColor("hsb(280, 62%, 86%)"));

	return (
		<div className="flex flex-col items-center gap-4">
			<ColorWheel
				value={color}
				onChange={setColor}
				outerRadius={110}
				innerRadius={84}
			>
				<div className="pointer-events-none absolute inset-0 flex items-center justify-center">
					<ColorArea
						value={color}
						onChange={setColor}
						colorSpace="hsb"
						xChannel="saturation"
						yChannel="brightness"
						className="pointer-events-auto size-[116px]"
					/>
				</div>
			</ColorWheel>
			<p className="font-mono text-sm text-muted-foreground">
				{color.toString("hex")}
			</p>
		</div>
	);
};
