import type { ReactNode } from "react";
import { Button } from "#/components/jk/button";
import { Card } from "#/components/jk/card";
import { cx } from "#/lib/utils";

/**
 * La carte d'un graphique ou d'une liste : titre, description, actions a
 * droite, puis le corps. Sans filet : l'ombre de la carte suffit.
 */
export function Panel({
	title,
	description,
	actions,
	children,
	className,
	bodyClassName,
	headingLevel = 3,
	id,
}: {
	title: string;
	description?: string;
	actions?: ReactNode;
	children: ReactNode;
	className?: string;
	bodyClassName?: string;
	headingLevel?: 2 | 3;
	id: string;
}) {
	const Heading = headingLevel === 2 ? "h2" : "h3";
	return (
		<Card
			size="none"
			border={false}
			className={cx("flex min-w-0 flex-col", className)}
		>
			<section aria-labelledby={id} className="flex min-w-0 flex-1 flex-col">
				<header className="flex items-start gap-2 pt-4 pr-4 pl-5">
					<div className="min-w-0 flex-1">
						<Heading
							id={id}
							className="text-[0.8125rem] leading-5 font-medium text-title-foreground"
						>
							{title}
						</Heading>
						{description && (
							<p className="mt-0.5 text-[0.8125rem] leading-5 text-muted-foreground">
								{description}
							</p>
						)}
					</div>
					{actions && (
						<div className="-mt-1 flex shrink-0 items-center gap-1">
							{actions}
						</div>
					)}
				</header>
				<div className={cx("min-w-0 flex-1 px-5 pt-4 pb-5", bodyClassName)}>
					{children}
				</div>
			</section>
		</Card>
	);
}

/** Le petit bouton fantome des en-tetes de carte (« Table », « Team → »). */
export function PanelAction({
	icon,
	iconEnd,
	children,
}: {
	icon?: string;
	iconEnd?: string;
	children: ReactNode;
}) {
	return (
		<Button
			variant="ghost"
			size="xs"
			className="h-7 px-2 text-[0.8125rem] font-normal text-muted-foreground"
		>
			{icon && (
				<span aria-hidden="true" className={`iconify ${icon} size-3.5`} />
			)}
			{children}
			{iconEnd && (
				<span aria-hidden="true" className={`iconify ${iconEnd} size-3.5`} />
			)}
		</Button>
	);
}
