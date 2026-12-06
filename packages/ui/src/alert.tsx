import { tv, type VariantProps } from "tailwind-variants";
import { cx } from "@/lib/utils";

/**
 * Alerte, a la shadcn : `Alert`, `AlertTitle`, `AlertDescription`. La grille
 * icone + texte ne s'applique qu'avec `AlertTitle` ou `AlertDescription` : un
 * contenu libre garde sa mise en page. L'icone peut etre un `svg` ou une
 * icone `.iconify`. `success`, `warning` et `info` sont les couleurs jk-board.
 */
export const alertVariants = tv({
	base: [
		"relative w-full border px-4 py-3 text-sm",
		// Grille icone + texte, seulement avec AlertTitle / AlertDescription.
		"has-[>[data-slot=alert-title],>[data-slot=alert-description]]:grid has-[>[data-slot=alert-title],>[data-slot=alert-description]]:grid-cols-[0_1fr] has-[>[data-slot=alert-title],>[data-slot=alert-description]]:items-start has-[>[data-slot=alert-title],>[data-slot=alert-description]]:gap-y-0.5 has-[>[data-slot=alert-title],>[data-slot=alert-description]]:has-[>svg,>.iconify]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>[data-slot=alert-title],>[data-slot=alert-description]]:has-[>svg,>.iconify]:gap-x-3 has-[>[data-slot=alert-title],>[data-slot=alert-description]]:[&>svg]:size-4 has-[>[data-slot=alert-title],>[data-slot=alert-description]]:[&>svg]:translate-y-0.5 has-[>[data-slot=alert-title],>[data-slot=alert-description]]:[&>svg]:text-current has-[>[data-slot=alert-title],>[data-slot=alert-description]]:[&>.iconify]:size-4 has-[>[data-slot=alert-title],>[data-slot=alert-description]]:[&>.iconify]:translate-y-0.5",
	],
	variants: {
		variant: {
			default: "border-border bg-card text-card-foreground",
			destructive:
				"border-destructive/30 bg-destructive/6 text-destructive-text *:data-[slot=alert-description]:text-destructive-text/90",
			success:
				"border-success/30 bg-success/8 text-success-text *:data-[slot=alert-description]:text-success-text/90",
			warning:
				"border-warning/35 bg-warning/10 text-warning-text *:data-[slot=alert-description]:text-warning-text/90",
			info: "border-info/30 bg-info/8 text-info-text *:data-[slot=alert-description]:text-info-text/90",
		},
		radius: {
			default: "rounded-(--radius-ui)",
			none: "rounded-none",
		},
	},
	defaultVariants: {
		variant: "default",
		radius: "default",
	},
});

export type AlertVariants = VariantProps<typeof alertVariants>;

export interface AlertProps
	extends React.ComponentProps<"div">,
		AlertVariants {}

export const Alert = ({ className, variant, radius, ...props }: AlertProps) => (
	<div
		data-slot="alert"
		role="alert"
		className={alertVariants({ variant, radius, className })}
		{...props}
	/>
);

export const AlertTitle = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		data-slot="alert-title"
		className={cx(
			"col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight",
			className,
		)}
		{...props}
	/>
);

export const AlertDescription = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		data-slot="alert-description"
		className={cx(
			"col-start-2 grid justify-items-start gap-1 text-sm text-muted-foreground [&_p]:leading-relaxed",
			className,
		)}
		{...props}
	/>
);
