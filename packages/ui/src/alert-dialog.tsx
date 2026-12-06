"use client";

import { Button, type ButtonProps } from "./button";
import {
	DialogBody,
	DialogClose,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "./dialog";
import { Modal, ModalContent } from "./modal";

/**
 * Confirmation that interrupts the user: `role="alertdialog"`, no light
 * dismiss (clicking outside or pressing Escape does not count as an answer
 * unless you opt in), and focus lands on the cancel action.
 */
const AlertDialog = Modal;

interface AlertDialogContentProps {
	title: string;
	description?: React.ReactNode;
	/** Label of the confirming action. */
	actionLabel?: string;
	cancelLabel?: string;
	/** `destructive` colore l'action de confirmation. */
	variant?: ButtonProps["variant"];
	onAction?: () => void;
	children?: React.ReactNode;
	size?: React.ComponentProps<typeof ModalContent>["size"];
}

const AlertDialogContent = ({
	title,
	description,
	actionLabel = "Confirm",
	cancelLabel = "Cancel",
	variant = "default",
	onAction,
	children,
	size = "sm",
}: AlertDialogContentProps) => (
	<ModalContent role="alertdialog" isDismissable={false} size={size}>
		{({ close }) => (
			<>
				<DialogHeader>
					<DialogTitle>{title}</DialogTitle>
					{description && <DialogDescription>{description}</DialogDescription>}
				</DialogHeader>
				{children && <DialogBody>{children}</DialogBody>}
				<DialogFooter>
					<DialogClose autoFocus>{cancelLabel}</DialogClose>
					<Button
						variant={variant}
						onPress={() => {
							onAction?.();
							close();
						}}
					>
						{actionLabel}
					</Button>
				</DialogFooter>
			</>
		)}
	</ModalContent>
);

export type { AlertDialogContentProps };
export { AlertDialog, AlertDialogContent };
