"use client";

import {
	Button as AriaButton,
	FileTrigger as FileTriggerPrimitive,
	type FileTriggerProps as FileTriggerPrimitiveProps,
} from "react-aria-components";
import { cx } from "@/lib/utils";
import { type ButtonSize, type ButtonVariant, buttonVariants } from "./button";
import { Loader } from "./loader";

export interface FileTriggerProps extends FileTriggerPrimitiveProps {
	isDisabled?: boolean;
	isPending?: boolean;
	ref?: React.RefObject<HTMLInputElement>;
	className?: string;
	variant?: ButtonVariant;
	size?: ButtonSize;
}

export const FileTrigger = ({
	variant = "outline",
	size = "default",
	ref,
	className,
	...props
}: FileTriggerProps) => {
	return (
		<FileTriggerPrimitive ref={ref} {...props}>
			<AriaButton
				className={buttonVariants({
					size,
					variant,
					className: cx("gap-x-1.5", className),
				})}
				isDisabled={props.isDisabled}
			>
				{!props.isPending ? (
					props.defaultCamera ? (
						<span aria-hidden className="iconify size-4 ph--camera" />
					) : props.acceptDirectory ? (
						<span aria-hidden className="iconify size-4 ph--folder" />
					) : (
						<span aria-hidden className="iconify size-4 ph--paperclip" />
					)
				) : (
					<Loader />
				)}
				{props.children ? (
					props.children
				) : (
					<>
						{props.allowsMultiple
							? "Browse a files"
							: props.acceptDirectory
								? "Browse"
								: "Browse a file"}
						...
					</>
				)}
			</AriaButton>
		</FileTriggerPrimitive>
	);
};
