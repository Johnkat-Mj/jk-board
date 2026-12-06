"use client";

import { twMerge } from "cn";
import { createContext, use, useEffect } from "react";
import type {
	AutocompleteProps,
	MenuProps,
	MenuTriggerProps,
	ModalOverlayProps,
	SearchFieldProps,
} from "react-aria-components";
import {
	Autocomplete,
	Button,
	Collection,
	Dialog,
	Header,
	Input,
	Menu as MenuPrimitive,
	MenuSection,
	Modal,
	ModalContext,
	ModalOverlay,
	OverlayTriggerStateContext,
	SearchField,
	useFilter,
} from "react-aria-components";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "@/lib/utils";
import { DropdownKeyboard } from "./dropdown";
import { Loader } from "./loader";
import {
	MenuDescription,
	MenuItem,
	MenuLabel,
	type MenuSectionProps,
	MenuSeparator,
} from "./menu";

interface CommandMenuProviderProps {
	isPending?: boolean;
	escapeButton?: boolean;
}

const CommandMenuContext = createContext<CommandMenuProviderProps | undefined>(
	undefined,
);

const useCommandMenu = () => {
	const context = use(CommandMenuContext);

	if (!context) {
		throw new Error(
			"useCommandMenu must be used within a <CommandMenuProvider />",
		);
	}

	return context;
};

const sizes = {
	xs: "sm:max-w-xs",
	sm: "sm:max-w-sm",
	md: "sm:max-w-md",
	lg: "sm:max-w-lg",
	xl: "sm:max-w-xl",
	"2xl": "sm:max-w-2xl",
	"3xl": "sm:max-w-3xl",
};

interface CommandMenuProps
	extends AutocompleteProps,
		MenuTriggerProps,
		CommandMenuProviderProps {
	isDismissable?: boolean;
	"aria-label"?: string;
	shortcut?: string;
	className?: string;
	size?: keyof typeof sizes;
	overlay?: Pick<ModalOverlayProps, "className">;
}

const CommandMenu = ({
	onOpenChange,
	className,
	isDismissable = true,
	escapeButton = true,
	isPending,
	overlay,
	size = "lg",
	shortcut,
	// Props de l'Autocomplete : elles ne vont pas a la ModalOverlay.
	inputValue,
	defaultInputValue,
	onInputChange,
	filter: filterProp,
	disableAutoFocusFirst,
	disableVirtualFocus,
	children,
	...props
}: CommandMenuProps) => {
	const { contains } = useFilter({ sensitivity: "base" });
	const filter =
		filterProp ??
		((textValue: string, inputValue: string) =>
			contains(textValue, inputValue));
	useEffect(() => {
		if (!shortcut) return;

		const onKeyDown = (e: KeyboardEvent) => {
			if (
				e.key.toLowerCase() === shortcut.toLowerCase() &&
				(e.metaKey || e.ctrlKey)
			) {
				// Sans cela, Cmd/Ctrl+K donne aussi le focus a la barre d'adresse.
				e.preventDefault();
				onOpenChange?.(true);
			}
		};

		document.addEventListener("keydown", onKeyDown);
		return () => document.removeEventListener("keydown", onKeyDown);
	}, [shortcut, onOpenChange]);
	return (
		<CommandMenuContext
			value={{ isPending: isPending, escapeButton: escapeButton }}
		>
			<ModalContext
				value={{ isOpen: props.isOpen, onOpenChange: onOpenChange }}
			>
				<ModalOverlay
					{...props}
					isDismissable={isDismissable}
					className={composeRenderProps(overlay?.className, (cls) =>
						cx(
							"fixed inset-0 z-50 h-(--visual-viewport-height,100vh) w-screen overflow-hidden bg-(--command-backdrop) backdrop-blur-(--command-backdrop-blur)",
							"grid grid-rows-[1fr_auto] justify-items-center text-center sm:grid-rows-[1fr_auto_3fr]",
							cls,
						),
					)}
				>
					<Modal
						className={cx(
							"command-surface row-start-2 bg-(--menu-bg) text-start text-popover-foreground shadow-(--menu-shadow) outline-none ring-1 ring-(--menu-border) md:row-start-1",
							"max-h-[calc(var(--visual-viewport-height)*0.8)] w-full sm:fixed sm:top-[10%] sm:left-1/2 sm:-translate-x-1/2",
							"rounded-t-(--menu-radius) md:rounded-(--menu-radius)",
							sizes[size],
							// Pas d'animation : une palette de commandes s'ouvre des dizaines de fois
							// par jour, au clavier. Elle doit apparaitre et disparaitre a l'instant.
							className,
						)}
					>
						<Dialog
							aria-label={props["aria-label"] ?? "Command Menu"}
							className="flex max-h-[inherit] flex-col overflow-hidden outline-hidden"
						>
							<Autocomplete
								filter={filter}
								inputValue={inputValue}
								defaultInputValue={defaultInputValue}
								onInputChange={onInputChange}
								disableAutoFocusFirst={disableAutoFocusFirst}
								disableVirtualFocus={disableVirtualFocus}
							>
								{children}
							</Autocomplete>
						</Dialog>
					</Modal>
				</ModalOverlay>
			</ModalContext>
		</CommandMenuContext>
	);
};

interface CommandMenuSearchProps extends SearchFieldProps {
	placeholder?: string;
	className?: string;
}

const CommandMenuSearch = ({
	className,
	placeholder,
	onKeyDown,
	...props
}: CommandMenuSearchProps) => {
	const state = use(OverlayTriggerStateContext);
	if (!state) {
		throw new Error("CommandMenuSearch must be used within a <CommandMenu>");
	}
	const { isPending, escapeButton } = useCommandMenu();
	return (
		<SearchField
			aria-label="Quick search"
			autoFocus
			className={cx(
				"flex w-full items-center border-b border-(--command-divider) px-(--command-search-px) py-1.5",
				className,
			)}
			{...props}
			// Echap ferme le menu, comme la touche « Esc » affichee dans le champ :
			// sans cela, le SearchField viderait d'abord la saisie.
			onKeyDown={(e) => {
				onKeyDown?.(e);
				if (e.key === "Escape") state.close();
			}}
		>
			{isPending ? (
				<Loader className="size-4.5" variant="spin" />
			) : (
				<span
					data-slot="command-menu-search-icon"
					className="iconify ph--magnifying-glass size-(--command-icon-size) shrink-0 text-muted-foreground"
				/>
			)}
			<Input
				placeholder={placeholder ?? "Search…"}
				className="w-full min-w-0 bg-transparent px-3 py-2.5 text-base text-foreground placeholder-muted-foreground/80 outline-hidden focus:outline-hidden sm:text-(length:--command-search-fs) [&::-ms-reveal]:hidden [&::-webkit-search-cancel-button]:hidden"
			/>
			{escapeButton && (
				<Button
					onPress={() => state?.close()}
					className="hidden cursor-default rounded-(--command-key-radius) bg-(--command-key-bg) text-muted-foreground ring-1 ring-(--command-key-ring) transition-colors data-hovered:bg-(--menu-item-hover) lg:inline lg:px-1.5 lg:py-0.5 lg:text-(length:--command-key-fs)"
				>
					Esc
				</Button>
			)}
		</SearchField>
	);
};

const CommandMenuEmpty = () => (
	<div className="p-4 text-center text-muted-foreground text-sm">
		No results found.
	</div>
);

/**
 * La liste des items. `renderEmptyState` remplace le message affiche quand
 * aucun item ne correspond a la recherche.
 */
const CommandMenuList = <T extends object>({
	className,
	renderEmptyState = CommandMenuEmpty,
	...props
}: MenuProps<T>) => {
	return (
		<MenuPrimitive
			className={composeRenderProps(className, (className) =>
				cx(
					"grid max-h-full flex-1 grid-cols-[auto_1fr] content-start overflow-y-auto p-(--menu-padding) sm:max-h-110 *:[[role=group]]:mb-2 *:[[role=group]]:last:mb-0",
					// L'etat vide occupe toute la largeur de la grille.
					"data-empty:block",
					className,
				),
			)}
			renderEmptyState={renderEmptyState}
			{...props}
		/>
	);
};

const CommandMenuSection = <T extends object>({
	className,
	ref,
	...props
}: MenuSectionProps<T>) => {
	return (
		<MenuSection
			ref={ref}
			className={twMerge(
				"col-span-full grid grid-cols-[auto_1fr] content-start gap-y-0.5",
				className,
			)}
			{...props}
		>
			{"label" in props && (
				<Header className="col-span-full block min-w-(--trigger-width) truncate px-(--menu-label-px) pt-2 pb-1.5 font-medium text-(length:--menu-label-fs) text-muted-foreground/80">
					{props.label}
				</Header>
			)}
			<Collection items={props.items}>{props.children}</Collection>
		</MenuSection>
	);
};

const CommandMenuItem = ({
	className,
	...props
}: React.ComponentProps<typeof MenuItem>) => {
	const textValue =
		props.textValue ||
		(typeof props.children === "string" ? props.children : undefined);
	return (
		<MenuItem
			{...props}
			textValue={textValue}
			className={composeRenderProps(className, (className) =>
				cx(
					"items-center gap-y-0.5",
					// Item centre verticalement : l'indicateur de selection aussi.
					"*:data-[slot=selection-indicator]:inset-y-0 *:data-[slot=selection-indicator]:my-auto",
					className,
				),
			)}
		/>
	);
};

interface CommandMenuDescriptionProps
	extends React.ComponentProps<typeof MenuDescription> {
	/**
	 * `end` : sur la ligne du libelle, aligne a droite (un indice court).
	 * `below` : sous le libelle, sur une ligne tronquee (un resultat de recherche).
	 */
	position?: "end" | "below";
}

const CommandMenuDescription = ({
	className,
	position = "end",
	...props
}: CommandMenuDescriptionProps) => {
	return (
		<MenuDescription
			className={twMerge(
				position === "end"
					? "col-start-3 row-start-1 ms-auto"
					: "col-start-2 truncate text-xs/5",
				className,
			)}
			{...props}
		/>
	);
};

const CommandMenuSeparator = ({
	className,
	...props
}: React.ComponentProps<typeof MenuSeparator>) => (
	<MenuSeparator className={twMerge("-mx-2", className)} {...props} />
);

const CommandMenuFooter = ({
	className,
	...props
}: React.ComponentProps<"div">) => {
	return (
		<div
			className={twMerge(
				"col-span-full flex flex-none items-center gap-4 border-t border-(--command-divider) px-(--command-search-px) py-2.5 text-muted-foreground text-xs",
				"[&_kbd]:mx-0.5 [&_kbd]:inline-grid [&_kbd]:h-(--command-key-size) [&_kbd]:min-w-(--command-key-size) [&_kbd]:place-content-center [&_kbd]:rounded-(--command-key-radius) [&_kbd]:bg-(--command-key-bg) [&_kbd]:text-(length:--command-key-fs) [&_kbd]:ring-1 [&_kbd]:ring-(--command-key-ring)",
				className,
			)}
			{...props}
		/>
	);
};

/** Une entree par touche ; l'id ajoute le rang d'apparition pour les repetitions. */
const splitKeys = (keys: string) => {
	const seen: Record<string, number> = {};
	return [...keys].map((key) => {
		seen[key] = (seen[key] ?? 0) + 1;
		return { id: `${key}${seen[key]}`, key };
	});
};

const CommandMenuLabel = MenuLabel;
const CommandMenuShortcut = ({
	className,
	keys,
	children,
	...props
}: Omit<React.ComponentProps<typeof DropdownKeyboard>, "children"> & {
	children?: React.ReactNode;
}) => (
	<DropdownKeyboard
		size="none"
		className={twMerge(
			"flex gap-1 font-sans text-(length:--command-key-fs) uppercase *:grid *:size-(--command-key-size) *:place-content-center *:rounded-(--command-key-radius) *:bg-(--command-key-bg) *:text-muted-foreground *:ring-1 *:ring-(--command-key-ring)",
			className,
		)}
		{...props}
	>
		{typeof keys === "string"
			? splitKeys(keys).map(({ id, key }) => <span key={id}>{key}</span>)
			: (keys ?? children)}
	</DropdownKeyboard>
);

export type {
	CommandMenuProps,
	CommandMenuSearchProps,
	CommandMenuDescriptionProps,
};
export {
	CommandMenu,
	CommandMenuSearch,
	CommandMenuList,
	CommandMenuItem,
	CommandMenuLabel,
	CommandMenuSection,
	CommandMenuDescription,
	CommandMenuShortcut,
	CommandMenuSeparator,
	CommandMenuFooter,
};
