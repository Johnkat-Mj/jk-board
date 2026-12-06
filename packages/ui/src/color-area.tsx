"use client";

import {
	ColorArea as RACColorArea,
	type ColorAreaProps as RACColorAreaProps,
} from "react-aria-components/ColorArea";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "@/lib/utils";
import { ColorThumb } from "./color-thumb";

export interface ColorAreaProps extends RACColorAreaProps {}

/**
 * Une surface a deux dimensions : deux canaux a la fois (par defaut saturation
 * et luminosite). Au clavier, les fleches deplacent la poignee.
 */
export function ColorArea({ className, style, ...props }: ColorAreaProps) {
	return (
		<RACColorArea
			{...props}
			data-slot="color-area"
			className={composeRenderProps(className, (className) =>
				cx(
					"aspect-square w-full max-w-56 shrink-0 rounded-(--radius-ui)",
					"shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)]",
					"data-disabled:bg-muted forced-colors:data-disabled:bg-[GrayText]",
					className,
				),
			)}
			style={composeRenderProps(
				style,
				(style, { defaultStyle, isDisabled }) => ({
					...defaultStyle,
					background: isDisabled ? undefined : defaultStyle.background,
					...style,
				}),
			)}
		>
			<ColorThumb />
		</RACColorArea>
	);
}
