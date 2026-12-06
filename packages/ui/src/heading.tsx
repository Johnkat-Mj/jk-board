"use client";

import type { HeadingProps } from "react-aria-components/Heading";
import { Heading as RAC_Heading } from "react-aria-components/Heading";
import { cx } from "@/lib/utils";

interface JkHeadingProps extends HeadingProps {
	level?: 1 | 2 | 3 | 4 | 5;
}

const levelSizeClasses = {
	1: "text-3xl font-bold tracking-tight",
	2: "text-2xl font-semibold tracking-tight",
	3: "text-xl font-semibold",
	4: "text-lg font-medium",
	5: "text-base font-medium",
} as const;

export function Heading({ level = 1, className, ...props }: JkHeadingProps) {
	const levelClass = levelSizeClasses[level] ?? levelSizeClasses[1];

	return (
		<RAC_Heading
			level={level}
			data-slot="heading"
			className={cx(levelClass, "text-title-foreground", className)}
			{...props}
		/>
	);
}
