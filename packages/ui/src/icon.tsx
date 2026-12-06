"use client";

import { cx } from "@/lib/utils";

interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
	name: string;
	size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
}

const sizeClasses = {
	xs: "size-3.5",
	sm: "size-4",
	md: "size-5",
	lg: "size-6.5",
	xl: "size-7.5",
	"2xl": "size-9",
} as const;

export function Icon({ name, size = "sm", className, ...props }: IconProps) {
	const sizeClass = sizeClasses[size] ?? sizeClasses.md;

	return (
		<span
			data-slot="icon"
			aria-hidden="true"
			className={cx("flex iconify", name, sizeClass, className)}
			{...props}
		/>
	);
}
