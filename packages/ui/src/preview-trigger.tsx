"use client";

import {
	type PreviewTriggerProps,
	PreviewTrigger as RACPreviewTrigger,
} from "react-aria-components/PreviewTrigger";
import { cx } from "@/lib/utils";
import { PopoverContent, type PopoverContentProps } from "./popover";

/**
 * Un apercu qui s'ouvre au survol, au focus ou a l'appui long, apres un court
 * delai. Contrairement a un tooltip, il peut contenir des liens et boutons :
 * Tab y entre, Echap le ferme et rend le focus au declencheur.
 *
 * Le declencheur doit etre focusable : Link, Button, ou `<Focusable>`.
 */
export function PreviewTrigger(props: PreviewTriggerProps) {
	return <RACPreviewTrigger {...props} />;
}

/** Le panneau d'apercu. */
export function PreviewContent({
	className,
	placement = "bottom",
	...props
}: PopoverContentProps) {
	return (
		<PopoverContent
			{...props}
			placement={placement}
			data-slot="preview-content"
			className={(renderProps) =>
				cx(
					"w-72 max-w-[calc(100vw-2rem)] p-4",
					typeof className === "function" ? className(renderProps) : className,
				)
			}
		/>
	);
}

export type { PreviewTriggerProps };
