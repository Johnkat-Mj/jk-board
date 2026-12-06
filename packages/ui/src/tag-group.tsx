"use client";

import { createContext, use } from "react";
import {
	Tag as AriaTag,
	TagGroup as AriaTagGroup,
	TagList as AriaTagList,
	Button,
	composeRenderProps,
} from "react-aria-components";
import type {
	TagGroupProps as AriaTagGroupProps,
	TagProps as AriaTagProps,
	TagListProps,
} from "react-aria-components/TagGroup";
import { tv, type VariantProps } from "tailwind-variants";
import { cx } from "@/lib/utils";

/**
 * Le rayon suit le theme : --radius-ui moins une unite d'espacement, celui
 * d'un element pose dans un champ. Changez --ui-radius et les tags suivent.
 */
const tagStyles = tv({
	base: [
		"group/tag relative inline-flex max-w-full shrink-0 cursor-default items-center rounded-(--tag-radius) border font-medium whitespace-nowrap outline-hidden forced-colors:outline",
		"[--tag-radius:calc(var(--radius-ui)-var(--spacing))]",
		"transition-[color,background-color,border-color,box-shadow] duration-(--duration-fast) ease-(--ease-out)",
		"*:data-[slot=icon]:shrink-0",
		"data-focus-visible:outline-2 data-focus-visible:outline-offset-1 data-focus-visible:outline-(--ui-input-focus-outline,var(--color-ring))",
		"data-disabled:opacity-50 data-disabled:forced-colors:text-[GrayText]",
		// La couleur de chaque variante lit ces deux variables.
		"[--tag-fg:var(--color-title-foreground)] [--tag-tint:var(--color-foreground)]",
	],
	variants: {
		size: {
			sm: "h-5 gap-1 px-1.5 text-[0.71875rem] *:data-[slot=icon]:size-3",
			md: "h-6 gap-1.5 px-2 text-xs *:data-[slot=icon]:size-3",
			lg: "h-7 gap-1.5 px-2.5 text-[0.8125rem] *:data-[slot=icon]:size-3.5",
		},
		variant: {
			soft: [
				"border-[color-mix(in_oklab,var(--tag-tint)_14%,transparent)] bg-[color-mix(in_oklab,var(--tag-tint)_8%,transparent)] text-(--tag-fg)",
				"data-hovered:border-[color-mix(in_oklab,var(--tag-tint)_28%,transparent)]",
			],
			outline: [
				"border-border bg-background text-(--tag-fg)",
				"data-hovered:border-[color-mix(in_oklab,var(--tag-tint)_35%,transparent)]",
			],
			solid: [
				"border-transparent bg-(--tag-tint) text-background",
				"data-hovered:bg-[color-mix(in_oklab,var(--tag-tint)_88%,transparent)]",
			],
		},
		color: {
			neutral: "",
			info: "[--tag-fg:var(--color-info-text)] [--tag-tint:var(--color-info)]",
			success:
				"[--tag-fg:var(--color-success-text)] [--tag-tint:var(--color-success)]",
			warning:
				"[--tag-fg:var(--color-warning-text)] [--tag-tint:var(--color-warning)]",
			destructive:
				"[--tag-fg:var(--color-destructive-text)] [--tag-tint:var(--color-destructive)]",
		},
		isInteractive: {
			true: "cursor-pointer",
		},
		isSelected: {
			// Un tag selectionne prend la couleur primaire, quelle que soit sa variante.
			true: "border-[color-mix(in_oklab,var(--color-primary)_35%,transparent)] bg-[color-mix(in_oklab,var(--color-primary)_10%,transparent)] text-primary data-hovered:border-[color-mix(in_oklab,var(--color-primary)_50%,transparent)] dark:text-[color-mix(in_oklab,var(--color-primary)_45%,white)]",
		},
		isInvalid: {
			true: "border-[color-mix(in_oklab,var(--color-destructive)_40%,transparent)] bg-[color-mix(in_oklab,var(--color-destructive)_10%,transparent)] text-(--color-destructive-text,var(--color-destructive))",
		},
	},
	defaultVariants: { size: "md", variant: "soft", color: "neutral" },
});

type TagStyle = Pick<
	VariantProps<typeof tagStyles>,
	"size" | "variant" | "color"
>;

/** Taille, variante et couleur par defaut des tags du groupe. */
const TagStyleContext = createContext<TagStyle>({});

export interface TagGroupProps
	extends AriaTagGroupProps,
		Pick<TagStyle, "size" | "variant"> {}

/**
 * Un groupe de tags, eventuellement selectionnables ou supprimables.
 * Composer avec `Label`, `Description` et `FieldError` (de ./input) :
 * React Aria les relie au groupe.
 */
export function TagGroup({
	className,
	size,
	variant,
	...props
}: TagGroupProps) {
	return (
		<TagStyleContext value={{ size, variant }}>
			<AriaTagGroup
				data-slot="control"
				className={cx(
					"flex flex-col gap-y-2 *:data-[slot=label]:font-medium",
					className,
				)}
				{...props}
			/>
		</TagStyleContext>
	);
}

export function TagList<T extends object>({
	className,
	...props
}: TagListProps<T>) {
	return (
		<AriaTagList
			className={composeRenderProps(className, (className) =>
				cx(
					"flex flex-wrap gap-1.5",
					"data-empty:text-sm data-empty:text-muted-foreground",
					className,
				),
			)}
			{...props}
		/>
	);
}

export interface TagProps extends AriaTagProps, TagStyle {
	/** Signale une valeur refusee (par exemple un e-mail mal forme). */
	isInvalid?: boolean;
}

export function Tag({
	children,
	className,
	size,
	variant,
	color,
	isInvalid,
	...props
}: TagProps) {
	const ctx = use(TagStyleContext);
	const textValue =
		props.textValue ?? (typeof children === "string" ? children : undefined);
	const resolvedVariant = variant ?? ctx.variant ?? "soft";

	return (
		<AriaTag
			textValue={textValue}
			data-invalid={isInvalid || undefined}
			{...props}
			className={composeRenderProps(
				className,
				(className, { selectionMode, allowsRemoving, isSelected }) =>
					tagStyles({
						size: size ?? ctx.size,
						variant: resolvedVariant,
						color,
						isInteractive: Boolean(props.href || selectionMode !== "none"),
						isSelected: isSelected && selectionMode !== "none",
						isInvalid,
						className: cx(allowsRemoving && "pe-0.5", className),
					}),
			)}
		>
			{composeRenderProps(
				children,
				(children, { allowsRemoving, isSelected, selectionMode }) => (
					<>
						{selectionMode !== "none" && isSelected ? (
							<span
								aria-hidden="true"
								data-slot="check"
								className="iconify ph--check-bold size-3 shrink-0"
							/>
						) : null}
						{children}
						{allowsRemoving ? (
							<Button
								slot="remove"
								className={cx(
									"flex size-4.5 shrink-0 cursor-pointer items-center justify-center rounded-[calc(var(--tag-radius)-var(--spacing)*0.5)] outline-hidden",
									"transition-[color,background-color] duration-(--duration-fast)",
									"data-focus-visible:outline-2 data-focus-visible:outline-(--ui-input-focus-outline,var(--color-ring))",
									resolvedVariant === "solid"
										? "text-background/70 data-hovered:bg-background/15 data-hovered:text-background"
										: "text-muted-foreground data-hovered:bg-[color-mix(in_oklab,var(--color-title-foreground)_8%,transparent)] data-hovered:text-title-foreground group-data-invalid/tag:text-current",
								)}
							>
								<span
									aria-hidden="true"
									className="iconify ph--x-bold size-3"
								/>
							</Button>
						) : null}
					</>
				),
			)}
		</AriaTag>
	);
}

/** Un point de couleur, avant le texte : la couleur vient d'une classe `text-*`. */
export function TagDot({ className }: { className?: string }) {
	return (
		<span
			aria-hidden="true"
			data-slot="dot"
			className={cx("size-1.5 shrink-0 rounded-full bg-current", className)}
		/>
	);
}

/** Un nombre en fin de tag (resultats, membres...). */
export function TagCount({
	className,
	children,
}: {
	className?: string;
	children: React.ReactNode;
}) {
	return (
		<span
			data-slot="count"
			className={cx(
				"font-normal tabular-nums text-muted-foreground group-data-selected/tag:text-current group-data-selected/tag:opacity-70",
				className,
			)}
		>
			{children}
		</span>
	);
}

/** Une image ronde au debut du tag, ou des initiales si `src` manque. */
export function TagAvatar({
	src,
	alt = "",
	className,
	children,
}: {
	src?: string;
	alt?: string;
	className?: string;
	children?: React.ReactNode;
}) {
	return src ? (
		<img
			data-slot="avatar"
			src={src}
			alt={alt}
			className={cx(
				"-ms-1 size-4 shrink-0 rounded-full object-cover",
				className,
			)}
		/>
	) : (
		<span
			aria-hidden="true"
			data-slot="avatar"
			className={cx(
				"-ms-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-muted text-[0.5rem] font-semibold text-title-foreground",
				className,
			)}
		>
			{children}
		</span>
	);
}

export { tagStyles };
