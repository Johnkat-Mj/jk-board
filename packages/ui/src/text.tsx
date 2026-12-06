"use client";

import type { TextProps } from "react-aria-components/Text";
import { Text as RAC_Text } from "react-aria-components/Text";
import { cx } from "@/lib/utils";

interface JkTextProps extends TextProps {
	elementType?: "p" | "span" | "div" | "label" | "small";
}

export function Text({ elementType = "p", className, ...props }: JkTextProps) {
	return (
		<RAC_Text
			elementType={elementType}
			data-slot="text"
			className={cx("text-muted-foreground", className)}
			{...props}
		/>
	);
}
