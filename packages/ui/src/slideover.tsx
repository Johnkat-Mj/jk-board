/*
 * Slideover : un panneau qui glisse depuis un bord de l'ecran, construit sur
 * Modal + Dialog de React Aria. Il s'ouvre et se ferme par une animation CSS, et
 * se ferme par Echap, un clic a l'exterieur ou le bouton de fermeture.
 *
 * A distinguer de `Sheet`, qui repose sur le Sheet natif de React Aria : un
 * panneau qu'on fait glisser au doigt (balayage pour fermer, points d'arret).
 * Slideover est le bon choix pour un panneau de bureau (filtres, details,
 * reglages) ; Sheet pour un tiroir tactile.
 */
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import type {
	DialogProps,
	DialogTriggerProps,
	ModalOverlayProps,
} from "react-aria-components/Modal";
import {
	Modal,
	ModalOverlay,
	DialogTrigger as RAC_DialogTrigger,
} from "react-aria-components/Modal";
import { tv } from "tailwind-variants";
import { cx } from "@/lib/utils";
import {
	Dialog,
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
				? "top-2 inset-x-2 max-h-[calc(100%-1rem)] rounded-ui ring-1 border-b-0"
				: side === "bottom"
					? "bottom-2 inset-x-2 max-h-[calc(100%-1rem)] rounded-ui ring-1 border-t-0"
					: side === "left"
						? "left-2 inset-y-2 rounded-ui ring-1 border-r-0"
						: "right-2 inset-y-2 rounded-ui ring-1 border-l-0",
	}));
};

const slideoverContentStyles = tv({
	base: [
		// `overflow-clip` rather than `overflow-hidden` — see the note in modal.tsx:
		// a hidden box is still programmatically scrollable, a clipped one is not.
		"fixed z-50 flex min-h-0 flex-col overflow-clip border-muted-foreground/20 bg-popover text-popover-foreground shadow-lg dark:border-border",
		"transform-gpu will-change-transform",
	],
	variants: {
		isEntering: {
			true: "fade-in animate-in duration-(--duration-sheet-in) ease-(--ease-drawer)",
		},
		isExiting: {
			true: "fade-in animate-out duration-(--duration-sheet-out) ease-(--ease-out)",
		},
		side: {
			// top/bottom sheets are only anchored on one edge, so they need an
			// explicit max height — otherwise a tall body grows past the viewport and
			// the footer ends up outside the clipped box.
			top: "entering:slide-in-from-top exiting:slide-out-to-top inset-x-0 top-0 max-h-full rounded-b-2xl border-b",
			bottom:
				"entering:slide-in-from-bottom exiting:slide-out-to-bottom inset-x-0 bottom-0 max-h-full rounded-t-2xl border-t",
			left: "entering:slide-in-from-left exiting:slide-out-to-left-80 inset-y-0 left-0 h-auto w-3/4 border-r sm:max-w-80",
			right:
				"entering:slide-in-from-right exiting:slide-out-to-right-80 inset-y-0 right-0 h-auto w-3/4 border-l sm:max-w-80",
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

type SlideoverProps = DialogTriggerProps;
const Slideover = (props: SlideoverProps) => {
	return <RAC_DialogTrigger {...props} />;
};

interface SlideoverContentProps
	extends Omit<ModalOverlayProps, "children">,
		Pick<DialogProps, "aria-label" | "role" | "aria-labelledby" | "children"> {
	closeButton?: boolean;
	isBlurred?: boolean;
	isFloat?: boolean;
	side?: Sides;
	overlay?: Omit<ModalOverlayProps, "children">;
}

const SlideoverContent = ({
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
	...props
}: SlideoverContentProps) => {
	const isDismissable = isDismissableInternal ?? role !== "alertdialog";
	return (
		<ModalOverlay
			isDismissable={isDismissable}
			{...props}
			{...overlay}
			className={composeRenderProps(overlay?.className, (cls) =>
				cx(
					"sheet-overlay",
					"overlay-on-enterring",
					"overlay-on-exiting",
					isBlurred && "backdrop-blur-xs",
					cls,
				),
			)}
		>
			<Modal
				className={composeRenderProps(className, (className, renderProps) =>
					slideoverContentStyles({
						...renderProps,
						side,
						isFloat,
						className,
					}),
				)}
			>
				<Dialog
					aria-label={ariaLabel}
					aria-labelledby={ariaLabelledby}
					role={role}
					className="min-h-0 flex-1"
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
				</Dialog>
			</Modal>
		</ModalOverlay>
	);
};

const SlideoverTrigger = DialogTrigger;
const SlideoverFooter = DialogFooter;
const SlideoverHeader = DialogHeader;
const SlideoverTitle = DialogTitle;
const SlideoverDescription = DialogDescription;
const SlideoverBody = DialogBody;
const SlideoverClose = DialogClose;

export type { SlideoverProps, SlideoverContentProps, Sides };
export {
	Slideover,
	SlideoverTrigger,
	SlideoverFooter,
	SlideoverHeader,
	SlideoverTitle,
	SlideoverDescription,
	SlideoverBody,
	SlideoverClose,
	SlideoverContent,
};
