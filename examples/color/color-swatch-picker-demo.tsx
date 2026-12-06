"use client";

import { useState } from "react";
import { type Color, parseColor } from "react-aria-components";
import {
	ColorSwatchPicker,
	ColorSwatchPickerItem,
} from "@/components/jk/color-swatch-picker";

const labels = [
	{ name: "Bug", color: "#ef4444" },
	{ name: "Feature", color: "#22c55e" },
	{ name: "Docs", color: "#3b82f6" },
	{ name: "Design", color: "#a855f7" },
	{ name: "Chore", color: "#71717a" },
	{ name: "Urgent", color: "#f97316" },
];

/** Choisir la couleur d'une etiquette, avec un apercu en direct. */
export const ColorSwatchPickerDemo = () => {
	const [color, setColor] = useState<Color>(parseColor(labels[2].color));
	const current =
		labels.find(
			(l) => parseColor(l.color).toString("hex") === color.toString("hex"),
		)?.name ?? "Custom";

	return (
		<div className="flex flex-col gap-4">
			<ColorSwatchPicker
				aria-label="Label color"
				value={color}
				onChange={setColor}
			>
				{labels.map((l) => (
					<ColorSwatchPickerItem key={l.name} color={l.color} shape="circle" />
				))}
			</ColorSwatchPicker>
			<span
				className="inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
				style={{
					color: color.toString("css"),
					backgroundColor: color
						.withChannelValue("alpha", 0.12)
						.toString("css"),
				}}
			>
				<span
					aria-hidden="true"
					className="size-1.5 rounded-full"
					style={{ backgroundColor: color.toString("css") }}
				/>
				{current}
			</span>
		</div>
	);
};
