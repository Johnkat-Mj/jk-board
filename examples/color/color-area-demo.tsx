"use client";

import { useState } from "react";
import { parseColor } from "react-aria-components";
import { ColorArea } from "@/components/jk/color-area";
import { ColorSlider } from "@/components/jk/color-slider";
import { ColorSwatch } from "@/components/jk/color-swatch";

export const ColorAreaDemo = () => {
	const [color, setColor] = useState(parseColor("hsb(219, 58%, 93%)"));

	return (
		<div className="flex flex-col items-start gap-4 sm:flex-row">
			<ColorArea
				value={color}
				onChange={setColor}
				colorSpace="hsb"
				xChannel="saturation"
				yChannel="brightness"
				className="sm:w-56"
			/>
			<div className="flex w-56 flex-col gap-4">
				<ColorSlider
					value={color}
					onChange={setColor}
					colorSpace="hsb"
					channel="hue"
					label="Hue"
				/>
				<div className="flex items-center gap-3">
					<ColorSwatch color={color} size="lg" />
					<dl className="text-sm">
						<dt className="sr-only">Hex</dt>
						<dd className="font-mono font-medium text-title-foreground">
							{color.toString("hex")}
						</dd>
						<dt className="sr-only">HSB</dt>
						<dd className="text-muted-foreground">{color.toString("hsb")}</dd>
					</dl>
				</div>
			</div>
		</div>
	);
};
