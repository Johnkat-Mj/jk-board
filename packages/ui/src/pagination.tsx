"use client";

import { cx } from "@/lib/utils";
import { Button } from "./button";
import { Link } from "./link";

interface PaginationProps
	extends Omit<React.ComponentProps<"nav">, "onChange"> {
	/** Current page, 1-based. */
	page: number;
	/** Total number of pages. */
	pageCount: number;
	onPageChange?: (page: number) => void;
	/** Build a real href per page; the buttons then render as links. */
	getHref?: (page: number) => string;
	/** Pages kept visible on each side of the current one. */
	siblings?: number;
}

const range = (from: number, to: number) =>
	Array.from(
		{ length: Math.max(0, to - from + 1) },
		(_, index) => from + index,
	);

/** 1 … 4 5 [6] 7 8 … 20 — `null` stands for an ellipsis. */
const getPages = (
	page: number,
	pageCount: number,
	siblings: number,
): (number | null)[] => {
	if (pageCount <= siblings * 2 + 5) return range(1, pageCount);
	const edge = siblings * 2 + 3;
	const showLeftGap = page - siblings > 2;
	const showRightGap = page + siblings < pageCount - 1;
	if (!showLeftGap) return [...range(1, edge), null, pageCount];
	if (!showRightGap)
		return [1, null, ...range(pageCount - edge + 1, pageCount)];
	return [1, null, ...range(page - siblings, page + siblings), null, pageCount];
};

const Pagination = ({
	page,
	pageCount,
	onPageChange,
	getHref,
	siblings = 1,
	className,
	...props
}: PaginationProps) => {
	const pages = getPages(page, pageCount, siblings);

	const item = (
		target: number,
		children: React.ReactNode,
		label: string,
		current = false,
	) => {
		const common = {
			size: "sm" as const,
			variant: current ? ("outline" as const) : ("ghost" as const),
			"aria-label": label,
			"aria-current": current ? ("page" as const) : undefined,
			className: cx("min-w-8 justify-center", current && "bg-muted"),
		};
		return getHref ? (
			<Link
				{...common}
				asButton
				href={getHref(target)}
				onPress={() => onPageChange?.(target)}
			>
				{children}
			</Link>
		) : (
			<Button {...common} onPress={() => onPageChange?.(target)}>
				{children}
			</Button>
		);
	};

	return (
		<nav
			aria-label="Pagination"
			className={cx("flex items-center gap-1", className)}
			{...props}
		>
			{page > 1 ? (
				item(
					page - 1,
					<span aria-hidden="true" className="iconify ph--caret-left" />,
					"Previous page",
				)
			) : (
				<Button
					size="icon-sm"
					variant="ghost"
					isDisabled
					aria-label="Previous page"
				>
					<span aria-hidden="true" className="iconify ph--caret-left" />
				</Button>
			)}
			{pages.map((value, index) =>
				value === null ? (
					<span
						// biome-ignore lint/suspicious/noArrayIndexKey: les points de suspension n'ont pas d'identite
						key={`gap-${index}`}
						aria-hidden="true"
						className="px-1 text-muted-foreground"
					>
						…
					</span>
				) : (
					<span key={value}>
						{item(value, value, `Page ${value}`, value === page)}
					</span>
				),
			)}
			{page < pageCount ? (
				item(
					page + 1,
					<span aria-hidden="true" className="iconify ph--caret-right" />,
					"Next page",
				)
			) : (
				<Button
					size="icon-sm"
					variant="ghost"
					isDisabled
					aria-label="Next page"
				>
					<span aria-hidden="true" className="iconify ph--caret-right" />
				</Button>
			)}
		</nav>
	);
};

export type { PaginationProps };
export { Pagination };
