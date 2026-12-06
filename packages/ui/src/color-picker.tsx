"use client";

import { Button } from "react-aria-components/Button";
import {
	ColorPicker as RACColorPicker,
	type ColorPickerProps as RACColorPickerProps,
} from "react-aria-components/ColorPicker";
import { Dialog, DialogTrigger } from "react-aria-components/Dialog";
import { cx } from "@/lib/utils";
import { ColorArea } from "./color-area";
import { ColorField } from "./color-field";
import { ColorSlider } from "./color-slider";
import { ColorSwatch } from "./color-swatch";
import { PopoverContent, type PopoverContentProps } from "./popover";

export interface ColorPickerProps
	extends Omit<RACColorPickerProps, "children"> {
	/** Libelle du declencheur, aussi nom accessible du panneau. */
	label?: string;
	/** Contenu du panneau. Par defaut : surface, teinte, alpha et champ hex. */
	children?: React.ReactNode;
	/** Classes du bouton declencheur. */
	className?: string;
	placement?: PopoverContentProps["placement"];
}

/**
 * Un bouton qui affiche la couleur et ouvre un panneau pour la modifier. Tous
 * les composants Color places dans le panneau partagent la meme valeur, sans
 * cablage : React Aria la leur transmet par contexte.
 */
export function ColorPicker({
	label,
	children,
	className,
	placement = "bottom start",
	...props
}: ColorPickerProps) {
	return (
		<RACColorPicker {...props}>
			<DialogTrigger>
				<Button
					data-slot="color-picker-trigger"
					className={cx(
						"inline-flex cursor-default items-center gap-2 rounded-(--radius-ui) p-1 pe-2.5 text-sm font-medium text-title-foreground outline-hidden",
						"transition-colors data-hovered:bg-(--overlay-light) data-pressed:bg-(--overlay-light)",
						"data-focus-visible:ring-3 data-focus-visible:ring-ring/40",
						!label && "pe-1",
						className,
					)}
				>
					<ColorSwatch size="sm" />
					{label && <span>{label}</span>}
				</Button>
				<PopoverContent
					placement={placement}
					className="w-auto max-w-none overflow-y-auto overscroll-contain p-3"
				>
					<Dialog
						aria-label={label ?? "Color picker"}
						className="flex w-56 flex-col gap-3 outline-hidden"
					>
						{children ?? (
							<>
								<ColorArea
									colorSpace="hsb"
									xChannel="saturation"
									yChannel="brightness"
								/>
								<ColorSlider colorSpace="hsb" channel="hue" />
								<ColorSlider channel="alpha" />
								<ColorField label="Hex" size="sm" />
							</>
						)}
					</Dialog>
				</PopoverContent>
			</DialogTrigger>
		</RACColorPicker>
	);
}
