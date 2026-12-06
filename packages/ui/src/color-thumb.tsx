"use client";

import {
	type ColorThumbProps,
	ColorThumb as RACColorThumb,
} from "react-aria-components/ColorThumb";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "@/lib/utils";

/**
 * La poignee commune a ColorArea, ColorSlider et ColorWheel. Elle prend la
 * couleur courante en fond ; React Aria la positionne via `defaultStyle`.
 */
export function ColorThumb({ className, style, ...props }: ColorThumbProps) {
	return (
		<RACColorThumb
			{...props}
			data-slot="color-thumb"
			style={composeRenderProps(
				style,
				(style, { defaultStyle, isDisabled }) => ({
					...defaultStyle,
					backgroundColor: isDisabled
						? undefined
						: defaultStyle.backgroundColor,
					...style,
				}),
			)}
			className={composeRenderProps(className, (className) =>
				cx(
					"top-1/2 left-1/2 box-border size-5 rounded-full border-2 border-white",
					"shadow-[0_0_0_1px_rgb(0_0_0/0.35),inset_0_0_0_1px_rgb(0_0_0/0.25)]",
					"transition-[width,height] duration-(--duration-fast) ease-(--ease-out) motion-reduce:transition-none",
					"data-dragging:size-6 data-focus-visible:size-7",
					"data-disabled:border-border data-disabled:bg-muted",
					"forced-colors:data-disabled:bg-[GrayText]",
					className,
				),
			)}
		/>
	);
}
