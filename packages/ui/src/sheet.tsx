import { composeRenderProps } from "react-aria-components/composeRenderProps";
import type {
	DialogProps,
	DialogTriggerProps,
} from "react-aria-components/Dialog";
import type { ModalOverlayProps } from "react-aria-components/Modal";
import {
	Sheet as RAC_Sheet,
	SheetBackdrop as RAC_SheetBackdrop,
	SheetContent as RAC_SheetContent,
	SheetOverlay as RAC_SheetOverlay,
	type SheetOverlayProps as RAC_SheetOverlayProps,
	SheetTrigger as RAC_SheetTrigger,
} from "react-aria-components/Sheet";
import { tv } from "tailwind-variants";
import { cx } from "@/lib/utils";
import {
	DialogBody,
	DialogClose,
	DialogCloseIcon,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "./dialog";

type Sides = "top" | "bottom" | "left" | "right";
const generateCompoundVariants = (sides: Array<Sides>) => {
	return sides.map((side) => ({
		side,
		isFloat: true,
		className:
			side === "top"
				? "m-2 w-[calc(100%-1rem)] max-h-[calc(100%-1rem)] rounded-ui ring-1 border-b-0"
				: side === "bottom"
					? "m-2 w-[calc(100%-1rem)] max-h-[calc(100%-1rem)] rounded-ui ring-1 border-t-0"
					: side === "left"
						? "m-2 h-[calc(100%-1rem)] rounded-ui ring-1 border-r-0"
						: "m-2 h-[calc(100%-1rem)] rounded-ui ring-1 border-l-0",
	}));
};

/*
 * Le panneau. React Aria le place lui-meme contre le bord choisi (dans une
 * scene qui defile, ce qui donne le geste de balayage) et l'anime en le faisant
 * glisser : ces classes ne portent que l'apparence et la taille.
 */
const sheetContentStyles = tv({
	base: [
		"flex min-h-0 flex-col overflow-clip border-muted-foreground/20 bg-popover text-popover-foreground shadow-lg outline-hidden dark:border-border",
		"will-change-transform",
	],
	variants: {
		side: {
			top: "w-full max-h-full rounded-b-2xl border-b",
			bottom: "w-full max-h-full rounded-t-2xl border-t",
			left: "h-full w-3/4 border-r sm:max-w-80",
			right: "h-full w-3/4 border-l sm:max-w-80",
		},
		isFloat: {
			false: "border-foreground/20 dark:border-border",
			true: "ring-foreground/5 dark:ring-border",
		},
	},
	compoundVariants: generateCompoundVariants([
		"top",
		"bottom",
		"left",
		"right",
	]),
});

type SheetProps = DialogTriggerProps;
const Sheet = (props: SheetProps) => {
	return <RAC_SheetTrigger {...props} />;
};

interface SheetContentProps
	extends Omit<ModalOverlayProps, "children">,
		Pick<DialogProps, "aria-label" | "role" | "aria-labelledby" | "children"> {
	closeButton?: boolean;
	isBlurred?: boolean;
	isFloat?: boolean;
	side?: Sides;
	overlay?: Omit<ModalOverlayProps, "children">;
}

const SheetContent = ({
	className,
	isBlurred = false,
	isDismissable: isDismissableInternal,
	side = "right",
	role = "dialog",
	closeButton = true,
	isFloat = true,
	overlay,
	children,
	"aria-label": ariaLabel,
	"aria-labelledby": ariaLabelledby,
	// Sans equivalent : un sheet qu'on peut fermer se ferme aussi par Echap et
	// par balayage. `isDismissable={false}` empeche les trois.
	isKeyboardDismissDisabled: _isKeyboardDismissDisabled,
	isEntering: _isEntering,
	isExiting: _isExiting,
	...props
}: SheetContentProps) => {
	const isDismissable = isDismissableInternal ?? role !== "alertdialog";
	const {
		className: overlayClassName,
		isDismissable: _overlayIsDismissable,
		isKeyboardDismissDisabled: _overlayKeyboard,
		isEntering: _overlayEntering,
		isExiting: _overlayExiting,
		...overlayProps
	} = overlay ?? {};
	return (
		<RAC_SheetOverlay
			{...(props as Omit<RAC_SheetOverlayProps, "children">)}
			{...(overlayProps as Omit<RAC_SheetOverlayProps, "children">)}
			position={side}
			preventDismissal={!isDismissable}
			className={composeRenderProps(overlayClassName, (cls) => cx("z-50", cls))}
		>
			<RAC_SheetBackdrop
				swipeAnimation="jk-sheet-backdrop"
				className={cx("bg-(--backdrop)", isBlurred && "backdrop-blur-xs")}
			/>
			<RAC_Sheet
				overscrollPadding={!isFloat}
				className={composeRenderProps(className, (className, renderProps) =>
					sheetContentStyles({
						...renderProps,
						side,
						isFloat,
						className,
					}),
				)}
			>
				<RAC_SheetContent
					data-slot="dialog"
					aria-label={ariaLabel}
					aria-labelledby={ariaLabelledby}
					role={role}
					className="peer/dialog group/dialog relative flex h-full min-h-0 flex-1 flex-col outline-hidden [--gutter:--spacing(6)] sm:[--gutter:--spacing(8)]"
				>
					{(values) => (
						<>
							{typeof children === "function" ? children(values) : children}
							{closeButton ? (
								<DialogCloseIcon
									className="top-2.5 right-2.5"
									isDismissable={isDismissable}
								/>
							) : null}
						</>
					)}
				</RAC_SheetContent>
			</RAC_Sheet>
		</RAC_SheetOverlay>
	);
};

const SheetTrigger = DialogTrigger;
const SheetFooter = DialogFooter;
const SheetHeader = DialogHeader;
const SheetTitle = DialogTitle;
const SheetDescription = DialogDescription;
const SheetBody = DialogBody;
const SheetClose = DialogClose;

export type { SheetProps, SheetContentProps, Sides };
export {
	Sheet,
	SheetTrigger,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetDescription,
	SheetBody,
	SheetClose,
	SheetContent,
};
