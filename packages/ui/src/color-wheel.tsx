"use client";

import {
	ColorWheelTrack,
	ColorWheel as RACColorWheel,
	type ColorWheelProps as RACColorWheelProps,
} from "react-aria-components/ColorWheel";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "@/lib/utils";
import { checkerboard } from "./color-swatch";
import { ColorThumb } from "./color-thumb";

export interface ColorWheelProps
	extends Omit<RACColorWheelProps, "outerRadius" | "innerRadius"> {
	/** Rayon exterieur, en px. */
	outerRadius?: number;
	/** Rayon interieur, en px : l'epaisseur de l'anneau est la difference. */
	innerRadius?: number;
}

/**
 * Un anneau pour choisir la teinte. Le centre est libre : y placer un apercu
 * ou une ColorArea (voir les exemples).
 */
export function ColorWheel({
	outerRadius = 100,
	innerRadius = 74,
	className,
	children,
	...props
}: ColorWheelProps) {
	return (
		<RACColorWheel
			{...props}
			outerRadius={outerRadius}
			innerRadius={innerRadius}
			data-slot="color-wheel"
			className={composeRenderProps(className, (className) =>
				cx("relative shrink-0", className),
			)}
		>
			{composeRenderProps(children, (children) => (
				<>
					<ColorWheelTrack
						className="data-disabled:bg-muted forced-colors:data-disabled:bg-[GrayText]"
						style={({ defaultStyle, isDisabled }) => ({
							...defaultStyle,
							background: isDisabled
								? undefined
								: `${defaultStyle.background}, ${checkerboard}`,
						})}
					/>
					<ColorThumb />
					{children}
				</>
			))}
		</RACColorWheel>
	);
}
