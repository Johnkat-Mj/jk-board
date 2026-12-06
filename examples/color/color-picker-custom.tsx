"use client";

import { ColorArea } from "@/components/jk/color-area";
import { ColorField } from "@/components/jk/color-field";
import { ColorPicker } from "@/components/jk/color-picker";
import { ColorSlider } from "@/components/jk/color-slider";
import {
	ColorSwatchPicker,
	ColorSwatchPickerItem,
} from "@/components/jk/color-swatch-picker";

const presets = [
	"#0f172a",
	"#2563eb",
	"#16a34a",
	"#eab308",
	"#ea580c",
	"#db2777",
	"#7c3aed",
];

/**
 * Composition : un panneau complet — surface, teinte, alpha, champs et
 * couleurs recentes. Chaque piece lit et ecrit la meme couleur.
 */
export const ColorPickerCustom = () => {
	return (
		<ColorPicker label="Stroke" defaultValue="#db2777">
			<ColorArea colorSpace="hsb" xChannel="saturation" yChannel="brightness" />
			<ColorSlider
				colorSpace="hsb"
				channel="hue"
				showValue={false}
				aria-label="Hue"
			/>
			<ColorSlider channel="alpha" showValue={false} aria-label="Opacity" />
			<div className="grid grid-cols-[1fr_4.5rem] gap-2">
				<ColorField aria-label="Hex" size="sm" />
				<ColorField aria-label="Opacity" channel="alpha" size="sm" />
			</div>
			<div className="flex flex-col gap-1.5 border-t border-border pt-3">
				<span className="text-xs font-medium text-muted-foreground">
					Presets
				</span>
				<ColorSwatchPicker aria-label="Presets">
					{presets.map((c) => (
						<ColorSwatchPickerItem key={c} color={c} size="sm" />
					))}
				</ColorSwatchPicker>
			</div>
		</ColorPicker>
	);
};
