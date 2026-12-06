"use client";

import type {
	ListBoxItemProps,
	ListBoxProps,
	ListBoxSectionProps,
} from "react-aria-components";
import {
	Collection,
	composeRenderProps,
	Header,
	ListBoxItem as ListBoxItemPrimitive,
	ListBox as ListBoxPrimitive,
	ListBoxSection as ListBoxSectionPrimitive,
	Text,
} from "react-aria-components";
import {
	type DropIndicatorProps,
	DropIndicator as RACDropIndicator,
} from "react-aria-components/useDragAndDrop";
import { cx } from "@/lib/utils";

const ListBox = <T extends object>({
	className,
	...props
}: ListBoxProps<T>) => (
	<ListBoxPrimitive
		className={composeRenderProps(className, (className) =>
			cx(
				"menu-surface flex w-full min-w-48 flex-col gap-0.5 rounded-(--menu-radius) border border-(--menu-border) bg-(--menu-bg) p-(--menu-padding) text-(length:--menu-item-fs) outline-hidden",
				"data-[orientation=horizontal]:flex-row",
				"data-drop-target:ring-2 data-drop-target:ring-primary data-drop-target:bg-primary/5",
				"data-empty:min-h-20 data-empty:items-center data-empty:justify-center data-empty:text-muted-foreground",
				className,
			),
		)}
		{...props}
	/>
);

const ListBoxItem = <T extends object>({
	className,
	children,
	...props
}: ListBoxItemProps<T>) => {
	const textValue = typeof children === "string" ? children : undefined;
	return (
		<ListBoxItemPrimitive
			textValue={textValue}
			className={composeRenderProps(className, (className) =>
				cx(
					"group relative flex min-h-(--menu-item-h) cursor-default select-none items-center gap-2 rounded-(--menu-item-radius) px-(--menu-item-px) py-1.5 text-(--control-text) outline-hidden transition-colors",
					"data-[hovered]:bg-(--menu-item-hover) data-[focused]:bg-(--menu-item-hover) data-[hovered]:text-title-foreground data-[focused]:text-title-foreground data-[focus-visible]:ring-2 data-[focus-visible]:ring-ring/60",
					"data-[selected]:bg-(--menu-item-selected) data-[selected]:text-title-foreground",
					"data-[disabled]:opacity-50",
					"data-dragging:opacity-50 data-allows-dragging:cursor-grab",
					"data-drop-target:bg-primary/10 data-drop-target:outline-2 data-drop-target:-outline-offset-2 data-drop-target:outline-primary",
					className,
				),
			)}
			{...props}
		>
			{composeRenderProps(children, (children, { isSelected }) => (
				<>
					<span className="flex min-w-0 flex-1 items-center gap-2">
						{children}
					</span>
					{isSelected && (
						<span
							aria-hidden="true"
							className="iconify ph--check size-3.5 shrink-0 text-primary"
						/>
					)}
				</>
			))}
		</ListBoxItemPrimitive>
	);
};

const ListBoxLabel = ({
	className,
	...props
}: React.ComponentProps<typeof Text>) => (
	<Text
		slot="label"
		className={cx("truncate font-medium", className)}
		{...props}
	/>
);

const ListBoxDescription = ({
	className,
	...props
}: React.ComponentProps<typeof Text>) => (
	<Text
		slot="description"
		className={cx("truncate text-xs text-muted-foreground", className)}
		{...props}
	/>
);

interface ListBoxSectionComponentProps<T> extends ListBoxSectionProps<T> {
	title?: string;
}

const ListBoxSection = <T extends object>({
	title,
	children,
	className,
	...props
}: ListBoxSectionComponentProps<T>) => (
	<ListBoxSectionPrimitive
		{...props}
		className={cx("flex flex-col gap-0.5", className)}
	>
		{title && (
			<Header className="px-(--menu-label-px) py-1 text-(length:--menu-label-fs) font-medium text-muted-foreground">
				{title}
			</Header>
		)}
		<Collection items={props.items}>{children}</Collection>
	</ListBoxSectionPrimitive>
);

/**
 * Le trait qui montre ou l'element sera depose. A rendre depuis
 * `renderDropIndicator` de `useDragAndDrop`.
 */
const ListBoxDropIndicator = ({ className, ...props }: DropIndicatorProps) => (
	<RACDropIndicator
		{...props}
		className={composeRenderProps(className, (className) =>
			cx(
				"relative z-20 h-0 outline-hidden",
				"data-drop-target:before:absolute data-drop-target:before:inset-x-1 data-drop-target:before:-top-px data-drop-target:before:h-0.5 data-drop-target:before:rounded-full data-drop-target:before:bg-primary",
				className,
			),
		)}
	/>
);

export {
	ListBoxDropIndicator,
	ListBox,
	ListBoxItem,
	ListBoxLabel,
	ListBoxDescription,
	ListBoxSection,
};
