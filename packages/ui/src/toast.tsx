"use client";

import {
	Button,
	Text,
	UNSTABLE_ToastContent as ToastContent,
	UNSTABLE_Toast as ToastPrimitive,
	UNSTABLE_ToastQueue as ToastQueue,
	UNSTABLE_ToastRegion as ToastRegion,
} from "react-aria-components/Toast";
import { cx } from "@/lib/utils";

type ToastVariant = "default" | "success" | "warning" | "destructive";

interface ToastValue {
	title: string;
	description?: string;
	variant?: ToastVariant;
}

/**
 * One queue for the whole app. Call `toast()` from anywhere (event handlers,
 * mutations, loaders) and mount `<Toaster />` once, near the root.
 *
 * react-aria still ships its toast under an `UNSTABLE_` prefix: the API can move
 * in a minor release. Everything that depends on it lives in this file.
 */
const toastQueue = new ToastQueue<ToastValue>({ maxVisibleToasts: 5 });

const toast = (value: ToastValue | string, options?: { timeout?: number }) =>
	toastQueue.add(typeof value === "string" ? { title: value } : value, {
		timeout: options?.timeout ?? 5000,
	});

const variants: Record<ToastVariant, string> = {
	default: "",
	success: "[--toast-accent:var(--color-success)]",
	warning: "[--toast-accent:var(--color-warning)]",
	destructive: "[--toast-accent:var(--color-destructive)]",
};

const Toaster = ({ className }: { className?: string }) => (
	<ToastRegion
		queue={toastQueue}
		className={cx(
			"fixed right-4 bottom-4 z-100 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2 outline-hidden",
			className,
		)}
	>
		{({ toast }) => (
			<ToastPrimitive
				toast={toast}
				className={cx(
					"relative flex items-start gap-3 rounded-ui border border-border bg-popover p-3.5 text-sm text-foreground shadow-lg outline-hidden",
					"border-l-4 border-l-(--toast-accent,var(--color-border-strong))",
					variants[toast.content.variant ?? "default"],
				)}
			>
				<ToastContent className="flex min-w-0 flex-1 flex-col gap-0.5">
					<Text slot="title" className="font-medium text-title-foreground">
						{toast.content.title}
					</Text>
					{toast.content.description && (
						<Text slot="description" className="text-muted-foreground">
							{toast.content.description}
						</Text>
					)}
				</ToastContent>
				<Button
					slot="close"
					aria-label="Dismiss"
					className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-hidden data-hovered:bg-muted data-hovered:text-title-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
				>
					<span aria-hidden="true" className="iconify ph--x size-3.5" />
				</Button>
			</ToastPrimitive>
		)}
	</ToastRegion>
);

export type { ToastVariant, ToastValue };
export { Toaster, toast, toastQueue };
