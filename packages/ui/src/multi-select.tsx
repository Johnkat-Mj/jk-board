"use client";

import { Children, isValidElement, use, useMemo, useRef } from "react";
import type {
	Key,
	ListBoxProps,
	SelectProps as SelectPrimitiveProps,
} from "react-aria-components";
import {
	Autocomplete,
	ListBox,
	Select as SelectPrimitive,
	SelectStateContext,
	SelectValue,
	useFilter,
} from "react-aria-components";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "@/lib/utils";
import {
	DropdownDescription,
	DropdownIcon,
	DropdownItem,
	type DropdownItemProps,
	DropdownLabel,
	DropdownSection,
	DropdownSeparator,
	ItemIndicatorContext,
	type ItemIndicatorOptions,
} from "./dropdown";
import { FieldButton } from "./field-button";
import { PopoverContent } from "./popover";
import { SearchField, SearchInput } from "./search-field";
import { Tag, TagGroup, TagList } from "./tag-group";
import { fieldStyles } from "./text-field";

type MultiSelectOption = {
	id: Key;
	name: string;
};

type Selection = "all" | Set<Key>;

interface MultiSelectProps<T extends MultiSelectOption>
	extends Omit<
		SelectPrimitiveProps<T, "multiple">,
		| "children"
		| "selectionMode"
		| "selectedKey"
		| "defaultSelectedKey"
		| "onSelectionChange"
		| "value"
		| "defaultValue"
		| "onChange"
	> {
	children?: React.ReactNode;
	/** Les cles selectionnees (controle). */
	value?: Iterable<Key>;
	/** Les cles selectionnees au depart (non controle). */
	defaultValue?: Iterable<Key>;
	onChange?: (value: Key[]) => void;
	/** @deprecated Utiliser `value`. */
	selectedKeys?: Selection | Iterable<Key>;
	/** @deprecated Utiliser `defaultValue`. */
	defaultSelectedKeys?: Selection | Iterable<Key>;
	/** @deprecated Utiliser `onChange`. */
	onSelectionChange?: (keys: Set<Key>) => void;
	placeholder?: string;
	/** Affiche un champ de recherche en tete de liste. Vrai par defaut. */
	isSearchable?: boolean;
	searchPlaceholder?: string;
	searchValue?: string;
	onSearchChange?: (value: string) => void;
	/** Au-dela, les etiquettes restantes sont resumees par « +N ». */
	maxVisibleTags?: number;
	/** Le contenu d'une etiquette (par defaut, `item.name`). */
	renderTag?: (item: T) => React.ReactNode;
}

interface MultiSelectContentProps<T extends MultiSelectOption>
	extends Omit<ListBoxProps<T>, "layout" | "orientation">,
		ItemIndicatorOptions {
	items: Iterable<T>;
}

const contentDisplayName = "MultiSelectContent";

/** Decrit la liste ; MultiSelect la rend dans son popover. */
const MultiSelectContent = <T extends MultiSelectOption>(
	_props: MultiSelectContentProps<T>,
) => null;
MultiSelectContent.displayName = contentDisplayName;

const MultiSelectPrimitive = SelectPrimitive as React.ComponentType<
	SelectPrimitiveProps<MultiSelectOption, "multiple">
>;

const toKeys = (keys: Selection | Iterable<Key> | undefined, all: Key[]) =>
	keys === undefined ? undefined : keys === "all" ? all : [...keys];

/**
 * La zone du champ : un clic n'importe ou (hors etiquette) ouvre la liste,
 * comme sur un Select. Le clavier passe par le bouton, seul element focusable
 * en plus des etiquettes.
 */
const MultiSelectField = ({
	ref,
	children,
}: {
	ref: React.Ref<HTMLDivElement>;
	children: React.ReactNode;
}) => {
	const state = use(SelectStateContext);
	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: raccourci souris ; le bouton porte le clavier.
		// biome-ignore lint/a11y/noStaticElementInteractions: idem.
		<div
			ref={ref}
			onClick={(e) => {
				if ((e.target as Element).closest("button, [role=row]")) return;
				// Le bouton prend le focus d'abord : c'est la que React Aria le
				// rendra a la fermeture.
				e.currentTarget
					.querySelector<HTMLButtonElement>("button[aria-haspopup]")
					?.focus();
				state?.open();
			}}
			className={cx(
				"group/multi-select-field flex min-h-(--field-h-md) w-full cursor-default items-center gap-2 py-1 ps-1 pe-1.5",
				"rounded-(--field-radius) border border-(--field-border) bg-(--field-bg) hover:border-(--field-border-hover)",
				"ui-form-ring-base outline-offset-0 transition-[border-color,outline-color,box-shadow] duration-(--duration-fast) ease-(--ease-out)",
				"has-focus-visible:border-transparent has-focus-visible:outline-(--ui-input-focus-outline) has-focus-visible:ring-(--focus-ring)",
				"group-data-open/multi-select:border-transparent group-data-open/multi-select:outline-(--ui-input-focus-outline) group-data-open/multi-select:ring-(--focus-ring)",
				"group-data-invalid/multi-select:border-transparent group-data-invalid/multi-select:outline-(--ui-input-invalid-outline)",
				"group-data-disabled/multi-select:cursor-not-allowed group-data-disabled/multi-select:opacity-50",
			)}
		>
			{children}
		</div>
	);
};

const ChevronUpDown = () => (
	<svg
		aria-hidden="true"
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 256 256"
		className="size-4 fill-muted-foreground"
	>
		<path d="M181.66,170.34a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-48-48a8,8,0,0,1,11.32-11.32L128,212.69l42.34-42.35A8,8,0,0,1,181.66,170.34Zm-96-84.68L128,43.31l42.34,42.35a8,8,0,0,0,11.32-11.32l-48-48a8,8,0,0,0-11.32,0l-48,48A8,8,0,0,0,85.66,85.66Z" />
	</svg>
);

const MultiSelect = <T extends MultiSelectOption>({
	children,
	className,
	placeholder = "Select options",
	isSearchable = true,
	searchPlaceholder = "Search",
	searchValue,
	onSearchChange,
	maxVisibleTags,
	renderTag,
	value,
	defaultValue,
	onChange,
	selectedKeys,
	defaultSelectedKeys,
	onSelectionChange,
	...props
}: MultiSelectProps<T>) => {
	const fieldRef = useRef<HTMLDivElement | null>(null);
	const { contains } = useFilter({ sensitivity: "base" });

	const { before, after, list } = useMemo(() => {
		const childArray = Children.toArray(children);
		const contentIndex = childArray.findIndex(
			(child) =>
				isValidElement(child) &&
				(child.type as typeof MultiSelectContent)?.displayName ===
					contentDisplayName,
		);
		if (contentIndex === -1) {
			return {
				before: childArray,
				after: [],
				list: null as MultiSelectContentProps<T> | null,
			};
		}
		const element = childArray[contentIndex] as React.ReactElement<
			MultiSelectContentProps<T>
		>;
		return {
			before: childArray.slice(0, contentIndex),
			after: childArray.slice(contentIndex + 1),
			list: element.props,
		};
	}, [children]);

	const {
		className: listClassName,
		items,
		children: listChildren,
		indicator = "checkbox",
		indicatorIcon,
		indicatorPosition = "start",
		renderEmptyState,
		...listProps
	} = list ?? ({} as Partial<MultiSelectContentProps<T>>);

	const allKeys = useMemo(
		() => (items ? [...items].map((item) => item.id) : []),
		[items],
	);

	const listBox = (
		<ListBox<T>
			layout="stack"
			orientation="vertical"
			className={composeRenderProps(listClassName, (cls) =>
				cx(
					"grid min-h-0 w-full flex-1 grid-cols-[auto_1fr] gap-y-0.5 overflow-y-auto p-1 outline-hidden",
					"*:data-[slot=section]:col-span-full *:[[role='group']+[role=group]]:mt-2 *:[[role='group']+[role=separator]]:mt-1",
					cls,
				),
			)}
			items={items}
			renderEmptyState={
				renderEmptyState ??
				(() => (
					<p className="col-span-full px-3 py-4 text-center text-muted-foreground text-sm">
						No results
					</p>
				))
			}
			{...listProps}
		>
			{listChildren}
		</ListBox>
	);

	return (
		<MultiSelectPrimitive
			data-slot="control"
			selectionMode="multiple"
			placeholder={placeholder}
			value={toKeys(value ?? selectedKeys, allKeys)}
			defaultValue={toKeys(defaultValue ?? defaultSelectedKeys, allKeys)}
			onChange={(keys) => {
				const next = [...(keys as Key[])];
				onChange?.(next);
				onSelectionChange?.(new Set(next));
			}}
			className={composeRenderProps(className, (className) =>
				cx(fieldStyles(), "group/multi-select", className),
			)}
			{...props}
		>
			{before}
			{list ? (
				<>
					<MultiSelectField ref={fieldRef}>
						<SelectValue<T> className="min-w-0 flex-1">
							{({ selectedItems, state, isPlaceholder }) => {
								const selected = selectedItems.filter(
									(item): item is T => item != null,
								);
								if (isPlaceholder) {
									return (
										<span className="block truncate px-2 text-muted-foreground sm:text-sm/6">
											{placeholder}
										</span>
									);
								}
								const shown =
									maxVisibleTags === undefined
										? selected
										: selected.slice(0, maxVisibleTags);
								const hidden = selected.length - shown.length;
								return (
									<span className="flex flex-wrap items-center gap-1">
										<TagGroup
											aria-label="Selected items"
											className="contents"
											onRemove={
												props.isDisabled
													? undefined
													: (keys) => {
															state.setValue(
																(state.value as Key[]).filter(
																	(k) => !keys.has(k),
																),
															);
														}
											}
										>
											<TagList items={shown} className="contents">
												{(item) => (
													<Tag id={item.id} textValue={item.name}>
														{renderTag ? renderTag(item) : item.name}
													</Tag>
												)}
											</TagList>
										</TagGroup>
										{hidden > 0 && (
											<span className="px-1 font-medium text-muted-foreground text-xs">
												+{hidden} more
											</span>
										)}
									</span>
								);
							}}
						</SelectValue>
						<FieldButton
							size="icon-sm"
							variant="ghost"
							className="self-start rounded-sm focus-visible:ring-0 data-focus-visible:ring-0"
						>
							<ChevronUpDown />
						</FieldButton>
					</MultiSelectField>
					<ItemIndicatorContext
						value={{ indicator, indicatorIcon, indicatorPosition }}
					>
						<PopoverContent
							triggerRef={fieldRef}
							placement="bottom start"
							className={cx(
								"menu-surface w-(--trigger-width) max-w-none overflow-hidden p-0",
								"flex max-h-96 flex-col",
							)}
						>
							{isSearchable ? (
								<Autocomplete filter={contains}>
									<SearchField
										autoFocus
										aria-label={searchPlaceholder}
										className="border-b border-border"
										value={searchValue}
										onChange={onSearchChange}
									>
										<SearchInput
											variant="unstyled"
											size="sm"
											groupClass="border-0 bg-transparent shadow-none"
											placeholder={searchPlaceholder}
										/>
									</SearchField>
									{listBox}
								</Autocomplete>
							) : (
								listBox
							)}
						</PopoverContent>
					</ItemIndicatorContext>
				</>
			) : null}
			{after}
		</MultiSelectPrimitive>
	);
};

const MultiSelectItem = (props: DropdownItemProps) => (
	<DropdownItem {...props} />
);
const MultiSelectSection = DropdownSection;
const MultiSelectSeparator = DropdownSeparator;
const MultiSelectLabel = DropdownLabel;
const MultiSelectDescription = DropdownDescription;
const MultiSelectIcon = DropdownIcon;

export type { MultiSelectProps, MultiSelectContentProps, MultiSelectOption };
export {
	MultiSelect,
	MultiSelectContent,
	MultiSelectDescription,
	MultiSelectIcon,
	MultiSelectItem,
	MultiSelectLabel,
	MultiSelectSection,
	MultiSelectSeparator,
};
