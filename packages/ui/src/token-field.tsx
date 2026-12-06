"use client";

import type { Key } from "react-aria-components";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import {
	Token as RACToken,
	TokenField as RACTokenField,
	type TokenFieldProps as RACTokenFieldProps,
	TokenInput as RACTokenInput,
	type TokenProps as RACTokenProps,
	type TokenFieldSegment,
	TokenFieldValue,
	type TokenInputProps,
	tokenFieldPositionToDOMRange,
} from "react-aria-components/TokenField";
import { tv, type VariantProps } from "tailwind-variants";
import { cx } from "@/lib/utils";
import { Description, Label } from "./input";

// ============================================================================
// Champ
// ============================================================================

export interface TokenFieldProps<T extends TokenFieldValue = TokenFieldValue>
	extends Omit<RACTokenFieldProps<T>, "children"> {
	label?: React.ReactNode;
	description?: React.ReactNode;
	placeholder?: string;
	/** Ref de la zone editable : sert d'ancre a un Popover (completions). */
	inputRef?: React.Ref<HTMLDivElement>;
	/** Classes de la zone editable. */
	inputClassName?: string;
	/** Rendu de chaque jeton ; par defaut `<Token>{segment.text}</Token>`. */
	children?: TokenInputProps<T>["children"];
}

/**
 * Un champ de texte qui contient des jetons (tags, @mentions, filtres). Sa
 * valeur est un `TokenFieldValue` : une suite de segments texte et jeton. Une
 * sous-classe decide comment le texte tape devient des jetons (voir
 * `TokenizingFieldValue` et `TagFieldValue` ci-dessous).
 *
 * Au clavier, un jeton se selectionne et s'efface comme un caractere.
 */
export function TokenField<T extends TokenFieldValue = TokenFieldValue>({
	label,
	description,
	placeholder,
	inputRef,
	inputClassName,
	className,
	children = (segment) => <Token>{segment.text}</Token>,
	...props
}: TokenFieldProps<T>) {
	return (
		<RACTokenField
			{...props}
			data-slot="control"
			className={composeRenderProps(className, (className) =>
				cx("group/token-field flex w-full flex-col gap-2", className),
			)}
		>
			{label && <Label>{label}</Label>}
			<RACTokenInput
				ref={inputRef}
				data-placeholder={placeholder}
				className={cx(
					"min-h-(--field-h-md,2.5rem) w-full rounded-(--field-radius) border border-(--field-border) bg-(--field-bg) px-3 py-1.5 text-sm/7 text-foreground outline-hidden",
					"transition-[border-color,box-shadow] duration-(--duration-fast) ease-(--ease-out)",
					"data-hovered:border-(--field-border-hover)",
					"data-focused:border-ring data-focused:ring-3 data-focused:ring-ring/25",
					"data-disabled:cursor-not-allowed data-disabled:opacity-50",
					"empty:before:pointer-events-none empty:before:text-muted-foreground empty:before:content-[attr(data-placeholder)]",
					"aria-multiline:min-h-24 aria-multiline:py-2",
					inputClassName,
				)}
			>
				{children}
			</RACTokenInput>
			{description && <Description>{description}</Description>}
		</RACTokenField>
	);
}

// ============================================================================
// Jeton
// ============================================================================

const tokenStyles = tv({
	base: [
		"mx-0.5 inline-flex h-6 cursor-default items-center gap-1 rounded-full px-2 align-middle text-xs font-medium whitespace-nowrap select-none",
		"transition-colors duration-(--duration-fast) selection:bg-transparent",
		"data-selected:bg-primary data-selected:text-primary-foreground",
		"data-disabled:opacity-60",
	],
	variants: {
		variant: {
			default: "bg-muted text-title-foreground inset-ring inset-ring-border",
			outline: "border border-border bg-background text-title-foreground",
			info: "bg-info/12 text-info-text",
			success: "bg-success/12 text-success-text",
			warning: "bg-warning/14 text-warning-text",
			destructive: "bg-destructive/12 text-destructive-text",
		},
		shape: {
			pill: "rounded-full",
			square: "rounded-(--radius-sm)",
		},
	},
	defaultVariants: { variant: "default", shape: "pill" },
});

export interface TokenProps
	extends RACTokenProps,
		VariantProps<typeof tokenStyles> {}

/** Un jeton dans le champ. La selection (clavier ou souris) le met en avant. */
export function Token({ className, variant, shape, ...props }: TokenProps) {
	return (
		<RACToken
			{...props}
			data-slot="token"
			className={composeRenderProps(className, (className) =>
				tokenStyles({ variant, shape, className }),
			)}
		/>
	);
}

// ============================================================================
// Valeurs
// ============================================================================

/**
 * Transforme en jetons tout ce qui correspond a une expression reguliere
 * (#hashtags, @mentions, URL...), a la saisie comme au chargement.
 */
export class TokenizingFieldValue<T = unknown> extends TokenFieldValue<T> {
	tokenRegex: RegExp;

	constructor(tokens: readonly TokenFieldSegment<T>[], tokenRegex: RegExp) {
		super(tokens);
		this.tokenRegex = tokenRegex;
	}

	protected override createFieldValue(
		segments: readonly TokenFieldSegment<T>[],
	): this {
		const Constructor = this.constructor as new (
			tokens: readonly TokenFieldSegment<T>[],
			tokenRegex: RegExp,
		) => this;
		return new Constructor(segments, this.tokenRegex);
	}

	static tokenize(text: string, tokenRegex: RegExp): TokenizingFieldValue {
		const empty = new TokenizingFieldValue([], tokenRegex);
		return new TokenizingFieldValue(empty.tokenize(text), tokenRegex);
	}

	protected override tokenize(text: string): TokenFieldSegment<T>[] {
		if (text.length === 0) return [{ type: "text", text }];
		const regex = this.tokenRegex;
		regex.lastIndex = 0;
		const segments: TokenFieldSegment<T>[] = [];
		let start = 0;
		for (let match = regex.exec(text); match; match = regex.exec(text)) {
			if (match.index > start) {
				segments.push({ type: "text", text: text.slice(start, match.index) });
			}
			segments.push({ type: "token", text: match[0] });
			start = match.index + match[0].length;
		}
		if (start < text.length)
			segments.push({ type: "text", text: text.slice(start) });
		return segments;
	}
}

/**
 * Un champ de tags : une virgule, un espace ou un retour a la ligne ferme le
 * tag en cours. `toString()` renvoie « a, b, c ».
 */
export class TagFieldValue extends TokenFieldValue {
	protected override tokenize(text: string): TokenFieldSegment[] {
		const parts = text.split(/[,\s​]/);
		const segments: TokenFieldSegment[] = parts.map((part, i) =>
			i === parts.length - 1 || part.length === 0
				? { type: "text", text: part }
				: { type: "token", text: part },
		);
		if (parts.at(-1)?.length === 0) segments.pop();
		return segments;
	}

	override toString(): string {
		return this.segments.map((segment) => segment.text).join(", ");
	}

	/** Les tags, sans le texte en cours de saisie. */
	get tags(): string[] {
		return this.segments.filter((s) => s.type === "token").map((s) => s.text);
	}
}

/**
 * La valeur d'un TokenField utilise comme champ d'un ComboBox multiple : les
 * jetons sont les cles selectionnees, le texte au curseur est la recherche.
 */
export class ComboBoxTokenFieldValue extends TokenFieldValue<Key> {
	getSelectedKeys(): Key[] {
		return this.segments
			.filter((segment) => segment.type === "token")
			.map((segment) => segment.value as Key);
	}

	getInputValue(): string {
		const segment = this.segments[this.caretPosition.index];
		return segment?.type === "text" ? segment.text : "";
	}

	setSelectedKeys(
		keys: Iterable<Key>,
		labelOf: (key: Key) => string = String,
	): ComboBoxTokenFieldValue {
		const next = [...keys];
		const current = this.getSelectedKeys();
		const added = next.filter((key) => !current.includes(key));
		const removed = new Set(current.filter((key) => !next.includes(key)));

		// La valeur est immuable : on la remplace pas a pas.
		let value = this as ComboBoxTokenFieldValue;
		for (const key of removed) {
			const index = value.segments.findIndex(
				(s) => s.type === "token" && s.value === key,
			);
			value = value.replaceRangeWithSegments(
				{ index, offset: 0 },
				{ index, offset: value.segments[index]?.text.length ?? 0 },
				[],
				false,
			);
		}
		if (added.length > 0) {
			const at = value.caretPosition.index;
			const segment = value.segments[at];
			value = value.replaceRangeWithSegments(
				{ index: at, offset: 0 },
				segment?.type === "text"
					? { index: at, offset: segment.text.length }
					: { index: at, offset: 0 },
				added.map((key) => ({
					type: "token" as const,
					text: labelOf(key),
					value: key,
				})),
				false,
			);
		}
		return value;
	}
}

export { TokenFieldValue, tokenFieldPositionToDOMRange };
export type { TokenFieldSegment };
