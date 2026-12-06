"use client";

import { twMerge } from "cn";
import { createContext, use } from "react";
import { composeRenderProps } from "react-aria-components";
import type {
	ProgressBarProps,
	ProgressBarRenderProps,
} from "react-aria-components/ProgressBar";
import { ProgressBar as ProgressBarPrimitive } from "react-aria-components/ProgressBar";
import { tv } from "tailwind-variants";
import { cx } from "@/lib/utils";

const ProgressBarContext = createContext<ProgressBarRenderProps | null>(null);

export const ProgressBar = ({
	className,
	children,
	...props
}: ProgressBarProps) => {
	return (
		<ProgressBarPrimitive
			data-slot="control"
			className={composeRenderProps(className, (className) =>
				cx(
					"w-full",
					"[&>[data-slot=progress-bar-header]+[data-slot=progress-bar-track]]:mt-2",
					"[&>[data-slot=progress-bar-header]+[data-slot=progress-bar-track]]:mt-2",
					"[&>[data-slot=progress-bar-header]+[slot='description']]:mt-1",
					"[&>[slot='description']+[data-slot=progress-bar-track]]:mt-2",
					"[&>[data-slot=progress-bar-track]+[slot=description]]:mt-2",
					"[&>[data-slot=progress-bar-track]+[slot=errorMessage]]:mt-2",
					"*:data-[slot=progress-bar-header]:font-medium",
					className,
				),
			)}
			{...props}
		>
			{(values) => (
				<ProgressBarContext value={{ ...values }}>
					{typeof children === "function" ? children(values) : children}
				</ProgressBarContext>
			)}
		</ProgressBarPrimitive>
	);
};

export const ProgressBarHeader = ({
	className,
	...props
}: React.ComponentProps<"div">) => {
	return (
		<div
			data-slot="progress-bar-header"
			className={twMerge("flex items-center justify-between", className)}
			{...props}
		/>
	);
};

export const ProgressBarValue = ({
	className,
	...props
}: Omit<React.ComponentProps<"span">, "children">) => {
	const context = use(ProgressBarContext);
	if (!context) {
		throw new Error("ProgressBarValue must be used within a <ProgressBar>");
	}
	const { valueText } = context;
	return (
		<span
			data-slot="progress-bar-value"
			className={twMerge("text-base/6 sm:text-sm/6", className)}
			{...props}
		>
			{valueText}
		</span>
	);
};

const trackVariants = tv({
	slots: {
		container:
			"relative w-full overflow-hidden rounded-full bg-(--progress-container-bg,var(--color-muted)) outline-1 outline-transparent -outline-offset-1",
		fill: "absolute inset-y-0 inset-s-0 rounded-full forced-colors:bg-[Highlight]",
	},
	variants: {
		size: {
			sm: { container: "h-1" },
			md: { container: "h-1.5" },
			lg: { container: "h-2.5" },
		},
		variant: {
			current: { fill: "bg-current" },
			primary: { fill: "bg-primary" },
			success: { fill: "bg-success" },
			warning: { fill: "bg-warning" },
			destructive: { fill: "bg-destructive" },
		},
		isIndeterminate: {
			true: {
				fill: "w-2/5 animate-[jk-progress-slide_2s_ease-in-out_infinite] motion-reduce:animate-none motion-reduce:w-full motion-reduce:opacity-50",
			},
			false: {
				fill: "transition-[width] duration-200 ease-linear motion-reduce:transition-none",
			},
		},
	},
	defaultVariants: { size: "md", variant: "current" },
});

interface ProgressBarTrackProps extends React.ComponentProps<"div"> {
	/** Epaisseur de la barre. */
	size?: "sm" | "md" | "lg";
	/**
	 * Couleur du remplissage. `current` (defaut) reprend la couleur du texte :
	 * `className="text-primary"` sur la ProgressBar suffit a la teinter.
	 */
	variant?: "current" | "primary" | "success" | "warning" | "destructive";
	/** Classes du remplissage. */
	fillClassName?: string;
}

export const ProgressBarTrack = ({
	className,
	ref,
	size,
	variant,
	fillClassName,
	...props
}: ProgressBarTrackProps) => {
	const context = use(ProgressBarContext);
	if (!context) {
		throw new Error("ProgressBarTrack must be used within a <ProgressBar>");
	}
	const { isIndeterminate, percentage } = context;
	const { container, fill } = trackVariants({ size, variant, isIndeterminate });
	return (
		<span data-slot="progress-bar-track" className="relative block w-full">
			<div ref={ref} className="flex w-full items-center gap-x-2" {...props}>
				<div
					data-slot="progress-container"
					className={container({ className })}
				>
					<div
						data-slot="progress-content"
						className={fill({ className: fillClassName })}
						style={isIndeterminate ? undefined : { width: `${percentage}%` }}
					/>
				</div>
			</div>
		</span>
	);
};

export type { ProgressBarTrackProps };
