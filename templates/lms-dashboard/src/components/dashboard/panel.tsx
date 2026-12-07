import type { ReactNode } from "react";
import { Card } from "#/components/jk/card";
import { cx } from "#/lib/utils";

/** The one card style of the page: same background, border, radius and padding everywhere. */
export function Panel({
	title,
	action,
	className,
	children,
}: {
	title: string;
	action?: ReactNode;
	className?: string;
	children: ReactNode;
}) {
	return (
		<Card
			size="none"
			role="region"
			aria-label={title}
			className={cx(
				"flex min-w-0 flex-col gap-5 rounded-2xl p-5 sm:p-6",
				className,
			)}
		>
			<div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
				<h2 className="text-base font-semibold tracking-tight text-title-foreground">
					{title}
				</h2>
				{action}
			</div>
			{children}
		</Card>
	);
}

export function PanelLink({
	href,
	children,
}: {
	href: string;
	children: ReactNode;
}) {
	return (
		<a
			href={href}
			className="rounded-sm text-sm text-muted-foreground transition-colors duration-150 hover:text-title-foreground"
		>
			{children}
		</a>
	);
}
