"use client";

import {
	ColorSlider as RACColorSlider,
	type ColorSliderProps as RACColorSliderProps,
	SliderOutput,
	SliderTrack,
} from "react-aria-components/ColorSlider";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "@/lib/utils";
import { checkerboard } from "./color-swatch";
import { ColorThumb } from "./color-thumb";
import { Label } from "./input";

export interface ColorSliderProps extends RACColorSliderProps {
	/** Libelle visible. Sans lui, le nom du canal sert de nom accessible. */
	label?: string;
	/** Affiche la valeur du canal a cote du libelle. */
	showValue?: boolean;
}

/** Ajuste un seul canal (teinte, alpha, rouge...) d'une couleur. */
export function ColorSlider({
	label,
	showValue = true,
	className,
	...props
}: ColorSliderProps) {
	return (
		<RACColorSlider
			{...props}
			data-slot="color-slider"
			className={composeRenderProps(className, (className) =>
				cx(
					"group/color-slider flex flex-col gap-2",
					"data-[orientation=horizontal]:w-full data-[orientation=horizontal]:max-w-56",
					"data-[orientation=vertical]:items-center",
					className,
				),
			)}
		>
			{(label || showValue) && (
				<div className="flex items-center justify-between gap-2 group-data-[orientation=vertical]/color-slider:hidden">
					{label && <Label>{label}</Label>}
					{showValue && (
						<SliderOutput className="ms-auto text-sm font-medium text-muted-foreground tabular-nums" />
					)}
				</div>
			)}
			<SliderTrack
				className={cx(
					"rounded-(--radius-ui) shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)]",
					"data-[orientation=horizontal]:h-6 data-[orientation=horizontal]:w-full",
					"data-[orientation=vertical]:h-48 data-[orientation=vertical]:w-6",
					"data-disabled:bg-muted forced-colors:data-disabled:bg-[GrayText]",
				)}
				style={({ defaultStyle, isDisabled }) => ({
					...defaultStyle,
					background: isDisabled
						? undefined
						: `${defaultStyle.background}, ${checkerboard}`,
				})}
			>
				<ColorThumb />
			</SliderTrack>
		</RACColorSlider>
	);
}
