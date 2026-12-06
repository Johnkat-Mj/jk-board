"use client";

import { useId, useMemo, useRef, useState } from "react";
import {
	Autocomplete,
	ListBox,
	ListBoxItem,
	Input as RACInput,
	TextField as RACTextField,
	Text,
	useFilter,
} from "react-aria-components";
import { cx } from "@/lib/utils";
import { Label } from "./input";
import { PopoverContent } from "./popover";
import { Tag, TagGroup, TagList } from "./tag-group";

type TagFieldSize = "sm" | "md" | "lg";

interface TagFieldProps {
	/** Libelle au-dessus du champ. */
	label?: React.ReactNode;
	/** Aide sous le champ. */
	description?: React.ReactNode;
	placeholder?: string;
	"aria-label"?: string;
	/** Les tags (controle). */
	value?: Iterable<string>;
	/** Les tags au depart (non controle). */
	defaultValue?: Iterable<string>;
	onChange?: (tags: string[]) => void;
	/** Un champ cache `name` par tag, pour les formulaires classiques. */
	name?: string;
	/** Nombre maximal de tags ; un compteur s'affiche a cote du libelle. */
	maxTags?: number;
	/** Caracteres qui ajoutent un tag, en plus d'Entree. Par defaut : la virgule. */
	separators?: string[];
	/** Regle verifiee pour chaque tag. */
	type?: "text" | "email" | "url";
	pattern?: RegExp;
	/** Regle libre : rend un message pour refuser le tag, sinon rien. */
	validateTag?: (tag: string) => string | null | undefined;
	/** Valeurs proposees dans une liste pendant la saisie. */
	suggestions?: string[];
	/** Accepter une valeur hors des suggestions. Vrai par defaut. */
	allowsCustomValue?: boolean;
	size?: TagFieldSize;
	isDisabled?: boolean;
	isReadOnly?: boolean;
	isRequired?: boolean;
	isInvalid?: boolean;
	/** Message affiche quand le champ est invalide. */
	errorMessage?: string;
	className?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isUrl = (value: string) => {
	try {
		return Boolean(new URL(value));
	} catch {
		return false;
	}
};

const fieldSizes: Record<TagFieldSize, string> = {
	sm: "min-h-(--field-h-sm,2rem) gap-1 p-1",
	md: "min-h-(--field-h-md,2.25rem) gap-1 p-1.5",
	lg: "min-h-(--field-h-lg,2.5rem) gap-1.5 p-1.5",
};

/** La partie tapee, en gras dans la suggestion. */
const Highlight = ({ text, query }: { text: string; query: string }) => {
	const at = text.toLocaleLowerCase().indexOf(query.toLocaleLowerCase());
	if (!query || at === -1) return <span className="truncate">{text}</span>;
	return (
		<span className="truncate">
			{text.slice(0, at)}
			<span className="font-semibold text-title-foreground">
				{text.slice(at, at + query.length)}
			</span>
			{text.slice(at + query.length)}
		</span>
	);
};

/**
 * Un champ ou le texte tape devient des tags : Entree ou une virgule ajoute,
 * un collage « a, b, c » en ajoute trois, Retour arriere dans le champ vide
 * retire le dernier. Les doublons sont ignores. Construit sur TextField,
 * TagGroup et, avec `suggestions`, Autocomplete de React Aria.
 */
export function TagField({
	label,
	description,
	placeholder,
	"aria-label": ariaLabel,
	value,
	defaultValue,
	onChange,
	name,
	maxTags,
	separators = [","],
	type = "text",
	pattern,
	validateTag,
	suggestions,
	allowsCustomValue = true,
	size = "md",
	isDisabled,
	isReadOnly,
	isRequired,
	isInvalid: isInvalidProp,
	errorMessage,
	className,
}: TagFieldProps) {
	const [internal, setInternal] = useState<string[]>(() => [
		...(defaultValue ?? []),
	]);
	const tags = useMemo(
		() => (value === undefined ? internal : [...value]),
		[value, internal],
	);
	const [text, setText] = useState("");
	const [missing, setMissing] = useState(false);
	const fieldRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const statusId = useId();
	const { contains } = useFilter({ sensitivity: "base" });

	const setTags = (next: string[]) => {
		if (value === undefined) setInternal(next);
		onChange?.(next);
		if (next.length > 0) setMissing(false);
	};

	const tagError = (tag: string): string | null => {
		if (type === "email" && !EMAIL.test(tag)) return `“${tag}” is not valid.`;
		if (type === "url" && !isUrl(tag)) return `“${tag}” is not valid.`;
		if (pattern && !pattern.test(tag)) return `“${tag}” is not valid.`;
		return validateTag?.(tag) ?? null;
	};

	const invalidTags = tags.filter((tag) => tagError(tag) !== null);
	const isFull = maxTags !== undefined && tags.length >= maxTags;
	const isInvalid = Boolean(isInvalidProp || invalidTags.length || missing);
	const isEditable = !isDisabled && !isReadOnly;

	const add = (raw: string[]) => {
		const next = [...tags];
		for (const piece of raw) {
			const tag = piece.trim().replace(/\s+/g, " ");
			if (!tag) continue;
			if (maxTags !== undefined && next.length >= maxTags) break;
			if (next.some((t) => t.toLocaleLowerCase() === tag.toLocaleLowerCase()))
				continue;
			if (
				!allowsCustomValue &&
				suggestions &&
				!suggestions.some(
					(s) => s.toLocaleLowerCase() === tag.toLocaleLowerCase(),
				)
			)
				continue;
			next.push(tag);
		}
		if (next.length !== tags.length) setTags(next);
		setText("");
	};

	const splitter = new RegExp(
		`[${separators.map((s) => s.replace(/[\\\]^-]/g, "\\$&")).join("")}\\n]`,
	);

	const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		// Une suggestion a le focus virtuel : Autocomplete s'en charge.
		if (e.currentTarget.getAttribute("aria-activedescendant")) return;
		if (e.key === "Enter" || separators.includes(e.key)) {
			// Entree n'envoie jamais le formulaire autour.
			e.preventDefault();
			if (text.trim()) add([text]);
		} else if (e.key === "Backspace" && text === "" && tags.length > 0) {
			setTags(tags.slice(0, -1));
		}
	};

	const status = missing
		? (errorMessage ?? "Add at least one item.")
		: invalidTags.length
			? (tagError(invalidTags[0]) ?? errorMessage)
			: isInvalidProp
				? errorMessage
				: isFull && maxTags
					? "Remove one to add another."
					: undefined;

	const matches =
		suggestions && text.trim()
			? suggestions.filter(
					(s) =>
						contains(s, text.trim()) &&
						!tags.some((t) => t.toLocaleLowerCase() === s.toLocaleLowerCase()),
				)
			: [];
	const canCreate =
		allowsCustomValue &&
		text.trim() !== "" &&
		!matches.some(
			(m) => m.toLocaleLowerCase() === text.trim().toLocaleLowerCase(),
		);
	const options = [
		...matches.map((m) => ({ id: m, label: m, create: false })),
		...(canCreate
			? [{ id: `create:${text.trim()}`, label: text.trim(), create: true }]
			: []),
	];
	const showSuggestions = Boolean(suggestions) && options.length > 0 && !isFull;

	const input = (
		<RACTextField
			aria-label={ariaLabel ?? (typeof label === "string" ? label : undefined)}
			value={text}
			onChange={(next) => {
				if (splitter.test(next)) {
					// Un collage (ou une virgule tapee) : tout ce qui precede le
					// dernier separateur devient des tags.
					const parts = next.split(splitter);
					const rest = parts.pop() ?? "";
					add(parts);
					setText(rest);
				} else {
					setText(next);
				}
			}}
			isDisabled={isDisabled}
			isReadOnly={isReadOnly || isFull}
			className={cx("flex flex-1", isFull ? "min-w-2" : "min-w-24")}
		>
			<RACInput
				ref={inputRef}
				type={type === "text" ? "text" : type}
				placeholder={tags.length === 0 ? placeholder : undefined}
				aria-describedby={status || description ? statusId : undefined}
				aria-invalid={isInvalid || undefined}
				onKeyDown={onKeyDown}
				className={cx(
					"h-6 w-full min-w-0 border-0 bg-transparent px-1 text-title-foreground outline-none",
					"placeholder:text-(--ui-input-place-holder,var(--color-muted-foreground)) disabled:cursor-not-allowed",
					size === "sm" ? "text-xs" : "text-sm",
				)}
			/>
		</RACTextField>
	);

	return (
		<div
			data-slot="control"
			data-invalid={isInvalid || undefined}
			data-disabled={isDisabled || undefined}
			className={cx(
				"group/tag-field relative flex w-full min-w-0 flex-col gap-2",
				className,
			)}
		>
			{(label || maxTags !== undefined) && (
				<div className="flex items-center justify-between gap-3">
					{label && (
						<Label
							onClick={() => inputRef.current?.focus()}
							className="cursor-default"
						>
							{label}
						</Label>
					)}
					{maxTags !== undefined && (
						<span className="ms-auto text-xs tabular-nums text-muted-foreground">
							{tags.length} / {maxTags}
						</span>
					)}
				</div>
			)}
			{/* biome-ignore lint/a11y/useKeyWithClickEvents: raccourci souris vers le champ, qui porte le clavier. */}
			{/* biome-ignore lint/a11y/noStaticElementInteractions: idem. */}
			<div
				ref={fieldRef}
				onClick={(e) => {
					if ((e.target as Element).closest("button, [role=row]")) return;
					inputRef.current?.focus();
				}}
				className={cx(
					"flex w-full flex-wrap items-center rounded-(--field-radius) border border-(--field-border) bg-(--field-bg) hover:border-(--field-border-hover)",
					"ui-form-ring-base outline-offset-0 transition-[border-color,outline-color,box-shadow] duration-(--duration-fast) ease-(--ease-out)",
					"has-[input:focus]:border-transparent has-[input:focus]:outline-(--ui-input-focus-outline) has-[input:focus]:ring-(--focus-ring)",
					"group-data-invalid/tag-field:border-transparent group-data-invalid/tag-field:outline-(--ui-input-invalid-outline) group-data-invalid/tag-field:ring-destructive/15",
					"group-data-disabled/tag-field:cursor-not-allowed group-data-disabled/tag-field:opacity-60",
					fieldSizes[size],
				)}
			>
				{tags.length > 0 && (
					<TagGroup
						aria-label={
							typeof label === "string"
								? `${label}, tags`
								: (ariaLabel ?? "Tags")
						}
						size={size === "lg" ? "md" : size === "sm" ? "sm" : "md"}
						className="contents"
						onRemove={
							isEditable
								? (keys) => {
										setTags(tags.filter((t) => !keys.has(t)));
										inputRef.current?.focus();
									}
								: undefined
						}
					>
						<TagList className="contents">
							{tags.map((tag) => (
								<Tag key={tag} id={tag} isInvalid={tagError(tag) !== null}>
									{tag}
								</Tag>
							))}
						</TagList>
					</TagGroup>
				)}
				{suggestions ? (
					<Autocomplete inputValue={text} onInputChange={setText}>
						{input}
						<PopoverContent
							triggerRef={fieldRef}
							isOpen={showSuggestions}
							isNonModal
							placement="bottom start"
							className="menu-surface w-(--trigger-width) max-w-none p-1"
						>
							<ListBox
								aria-label="Suggestions"
								items={options}
								shouldFocusOnHover
								onAction={(key) => {
									const option = options.find((o) => o.id === key);
									if (option) add([option.label]);
									inputRef.current?.focus();
								}}
								className="flex max-h-60 flex-col gap-px overflow-y-auto outline-hidden"
							>
								{(option) => (
									<ListBoxItem
										id={option.id}
										textValue={option.label}
										className={cx(
											"flex min-h-8 cursor-default items-center gap-2 rounded-[calc(var(--radius-ui)-var(--spacing))] px-2.5 text-sm text-muted-foreground outline-hidden",
											"data-focused:bg-muted data-focused:text-title-foreground",
										)}
									>
										{option.create ? (
											<>
												<span
													aria-hidden="true"
													className="iconify ph--plus size-3.5 shrink-0"
												/>
												<span className="truncate">
													Add “
													<span className="text-title-foreground">
														{option.label}
													</span>
													”
												</span>
											</>
										) : (
											<Highlight text={option.label} query={text.trim()} />
										)}
									</ListBoxItem>
								)}
							</ListBox>
						</PopoverContent>
					</Autocomplete>
				) : (
					input
				)}
			</div>
			{(status || description) && (
				<Text
					id={statusId}
					className={cx(
						"text-xs",
						isInvalid
							? "text-(--color-destructive-text,var(--color-destructive))"
							: "text-muted-foreground",
					)}
				>
					{status ?? description}
				</Text>
			)}
			{name &&
				tags.map((tag) => (
					<input key={tag} type="hidden" name={name} value={tag} />
				))}
			{isRequired && (
				<input
					tabIndex={-1}
					aria-hidden="true"
					required
					value={tags.length ? "1" : ""}
					onChange={() => {}}
					onInvalid={(e) => {
						e.preventDefault();
						setMissing(true);
						inputRef.current?.focus();
					}}
					className="sr-only"
				/>
			)}
			<span className="sr-only" aria-live="polite">
				{tags.length} {tags.length === 1 ? "tag" : "tags"}
			</span>
		</div>
	);
}

export type { TagFieldProps, TagFieldSize };
