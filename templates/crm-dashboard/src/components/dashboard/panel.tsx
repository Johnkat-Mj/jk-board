import type { ReactNode } from "react";
import { Card } from "#/components/jk/card";
import { cx } from "#/lib/utils";

/**
 * Carte de section : blanche sur le fond pierre, coins 2xl, ombre a peine
 * posee. Titre et action en tete, contenu dessous.
 */
export function Panel({
	title,
	description,
	action,
	children,
	className,
	bodyClassName,
}: {
	title: ReactNode;
	description?: string;
	action?: ReactNode;
	children: ReactNode;
	className?: string;
	bodyClassName?: string;
}) {
	return (
		<Card
			size="none"
			shadow={false}
			className={cx("flex flex-col rounded-ui shadow-xs", className)}
		>
			<div className="flex items-start justify-between gap-3 px-3.5 pt-3.5 sm:px-4 sm:pt-4">
				<div className="min-w-0">
					<h2 className="text-sm font-medium tracking-tight text-title-foreground">
						{title}
					</h2>
					{description && (
						<p className="mt-0.5 text-xs text-muted-foreground">
							{description}
						</p>
					)}
				</div>
				{action}
			</div>
			<div className={cx("flex-1 p-3.5 sm:p-4", bodyClassName)}>{children}</div>
		</Card>
	);
}

/** Lien « View all » des en-tetes de carte. */
export function ViewAll({ href }: { href: string }) {
	return (
		<a
			href={href}
			className="inline-flex items-center gap-1 text-xs whitespace-nowrap text-primary transition-colors duration-150 hover:text-primary/80"
		>
			View all
			<span aria-hidden="true" className="iconify ph--arrow-right size-3.5" />
		</a>
	);
}
