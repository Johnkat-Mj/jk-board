"use client";

import {
	ColorSwatch as RACColorSwatch,
	type ColorSwatchProps as RACColorSwatchProps,
} from "react-aria-components/ColorSwatch";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { tv, type VariantProps } from "tailwind-variants";

/** Damier sous la couleur : rend la transparence (canal alpha) visible. */
export const checkerboard =
	"repeating-conic-gradient(#d4d4d8 0% 25%, #fff 0% 50%) 50% / 12px 12px";

const swatchStyles = tv({
	base: "box-border shrink-0 shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] forced-color-adjust-none",
	variants: {
		size: {
			xs: "size-4",
			sm: "size-6",
			md: "size-8",
			lg: "size-10",
			xl: "size-14",
		},
		shape: {
			square: "rounded-(--radius-ui)",
			circle: "rounded-full",
		},
	},
	defaultVariants: { size: "md", shape: "square" },
});

export interface ColorSwatchProps
	extends RACColorSwatchProps,
		VariantProps<typeof swatchStyles> {}

/** Un apercu de couleur. Son nom accessible decrit la couleur (« rouge vif »). */
export function ColorSwatch({
	className,
	style,
	size,
	shape,
	...props
}: ColorSwatchProps) {
	return (
		<RACColorSwatch
			{...props}
			data-slot="color-swatch"
			className={composeRenderProps(className, (className) =>
				swatchStyles({ size, shape, className }),
			)}
			style={composeRenderProps(style, (style, { color }) => ({
				background: `linear-gradient(${color}, ${color}), ${checkerboard}`,
				...style,
			}))}
		/>
	);
}
