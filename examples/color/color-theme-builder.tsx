"use client";

import { useState } from "react";
import { type Color, parseColor } from "react-aria-components";
import { Badge } from "@/components/jk/badge";
import { Button } from "@/components/jk/button";
import { ColorPicker } from "@/components/jk/color-picker";
import { ColorSwatch } from "@/components/jk/color-swatch";
import {
	ColorSwatchPicker,
	ColorSwatchPickerItem,
} from "@/components/jk/color-swatch-picker";
import { Switch } from "@/components/jk/switch";

const brands = [
	"#2563eb",
	"#0d9488",
	"#16a34a",
	"#ca8a04",
	"#ea580c",
	"#e11d48",
	"#7c3aed",
];

/**
 * Composition complexe : un mini editeur de theme. La couleur choisie devient
 * `--primary` sur la zone d'apercu, et les composants jk la suivent.
 */
export const ColorThemeBuilder = () => {
	const [brand, setBrand] = useState<Color>(parseColor(brands[6]));
	const primary = brand.toString("css");

	return (
		<div className="grid w-full max-w-2xl gap-6 sm:grid-cols-[14rem_1fr]">
			<div className="flex flex-col gap-4">
				<div>
					<p className="text-sm font-medium text-title-foreground">
						Brand color
					</p>
					<p className="text-sm text-muted-foreground">
						Pick a preset or fine-tune it.
					</p>
				</div>
				<ColorSwatchPicker
					aria-label="Brand presets"
					value={brand}
					onChange={setBrand}
				>
					{brands.map((c) => (
						<ColorSwatchPickerItem key={c} color={c} shape="circle" />
					))}
				</ColorSwatchPicker>
				<ColorPicker label="Custom" value={brand} onChange={setBrand} />
			</div>

			<div
				className="flex flex-col gap-4 rounded-(--card-radius,var(--radius-lg)) border border-border bg-background p-5"
				style={
					{
						"--primary": primary,
						"--primary-foreground": "#fff",
						"--ring": primary,
						"--switch-bg-selected": primary,
					} as React.CSSProperties
				}
			>
				<div className="flex items-center gap-3">
					<ColorSwatch color={brand} shape="circle" size="lg" />
					<div className="min-w-0">
						<p className="font-semibold text-title-foreground">
							Acme Workspace
						</p>
						<p className="font-mono text-xs text-muted-foreground">
							{brand.toString("hex")}
						</p>
					</div>
					<Badge className="ms-auto">Pro</Badge>
				</div>
				<Switch defaultSelected>Email digests</Switch>
				<div className="flex gap-2">
					<Button size="sm">Publish</Button>
					<Button size="sm" variant="outline">
						Preview
					</Button>
				</div>
			</div>
		</div>
	);
};
