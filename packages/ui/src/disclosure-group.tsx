"use client";

import { createContext, useContext } from "react";
import type {
	DisclosureGroupProps as AriaDisclosureGroupProps,
	ButtonProps,
	DisclosurePanelProps,
	DisclosureProps,
} from "react-aria-components";
import { composeRenderProps } from "react-aria-components";
import { Button } from "react-aria-components/Button";
import {
	Disclosure as PrimitiveDisclosure,
	DisclosurePanel as PrimitiveDisclosurePanel,
} from "react-aria-components/Disclosure";
import { DisclosureGroup as PrimitiveDisclosureGroup } from "react-aria-components/DisclosureGroup";
import { Heading } from "react-aria-components/Heading";
import { tv, type VariantProps } from "tailwind-variants";
import { cx } from "@/lib/utils";

type DisclosureGroupContextValue = {
	variant: DisclosureGroupVariant;
	withIndicator: boolean;
};

const DisclosureGroupContext =
	createContext<DisclosureGroupContextValue | null>(null);

const useDisclosureGroupContext = () => {
	const ctx = useContext(DisclosureGroupContext);
	if (!ctx) {
		throw new Error(
			"Disclosure components must be used inside <DisclosureGroup />",
		);
	}
	return ctx;
};

/**
 * Variantes de l'accordeon : seulement l'apparence, sans intention de couleur.
 * `default` separe les elements par un filet, les autres en font des cartes ;
 * `link` et `none` n'ajoutent rien.
 */
export const disclosureItemVariants = tv({
	base: "grid font-medium",
	variants: {
		variant: {
			default: "border-b border-border",
			solid: "bg-muted text-title-foreground",
			soft: "bg-foreground/6 text-foreground",
			subtle: "border border-border bg-foreground/3 text-foreground",
			outline: "border border-border-strong text-foreground",
			link: "",
			none: "",
		},
	},
	defaultVariants: {
		variant: "default",
	},
});

export type DisclosureGroupVariant = NonNullable<
	VariantProps<typeof disclosureItemVariants>["variant"]
>;

type DisclosureGroupProps = {
	variant?: DisclosureGroupVariant;
	withIndicator?: boolean;
} & AriaDisclosureGroupProps;

const DisclosureGroup = ({
	className,
	variant = "default",
	withIndicator = true,
	...props
}: DisclosureGroupProps) => {
	return (
		<DisclosureGroupContext.Provider value={{ variant, withIndicator }}>
			<PrimitiveDisclosureGroup
				className={composeRenderProps(className, (className) =>
					cx(
						["[--disclosure-gutter-y:--spacing(2)]", "flex flex-col gap-y-2"],
						{
							"[--disclosure-gutter-x:--spacing(4)] [--disclosure-radius:var(--radius-ui)]":
								variant !== "default" && variant !== "none",
						},
						className,
					),
				)}
				{...props}
			/>
		</DisclosureGroupContext.Provider>
	);
};

const Disclosure = ({ className, ...props }: DisclosureProps) => {
	return (
		<PrimitiveDisclosure
			className={composeRenderProps(className, (className) =>
				cx("group/disclosure-item rounded-(--disclosure-radius)", className),
			)}
			{...props}
		/>
	);
};

type DisclosureItemProps = {} & DisclosureProps;
const DisclosureItem = ({ className, ...props }: DisclosureItemProps) => {
	const { variant } = useDisclosureGroupContext();
	return (
		<Disclosure
			{...props}
			className={composeRenderProps(className, (className) =>
				disclosureItemVariants({
					variant,
					className: cx("overflow-hidden", className),
				}),
			)}
		/>
	);
};

interface DisclosureTriggerProps extends ButtonProps {
	ref?: React.Ref<HTMLButtonElement>;
	withIndicator?: boolean;
}

const DisclosureTrigger = ({
	ref,
	className,
	withIndicator = true,
	...props
}: DisclosureTriggerProps) => {
	return (
		<Heading>
			<Button
				{...props}
				ref={ref}
				slot="trigger"
				className={composeRenderProps(className, (className) =>
					cx(
						[
							"focus-ring-inset [--width:--spacing(2.5)] disclosure-item-base",
							"relative isolate flex w-full cursor-default items-center justify-between text-left font-medium text-sm/6",
							"disabled:opacity-50",
						],
						"group cursor-pointer gap-3",
						className,
					),
				)}
			>
				{(values) => (
					<>
						{withIndicator ? (
							<div className="flex flex-1 flex-col">
								{typeof props.children === "function"
									? props.children(values)
									: props.children}
							</div>
						) : typeof props.children === "function" ? (
							props.children(values)
						) : (
							props.children
						)}
						{withIndicator ? (
							<DisclosureItemTriggerIndicator type="sign" className="ml-auto" />
						) : null}
					</>
				)}
			</Button>
		</Heading>
	);
};

type DisclosureItemTriggerProps = {} & DisclosureTriggerProps;
const DisclosureItemTrigger = ({
	ref,
	className,
	...props
}: DisclosureItemTriggerProps) => {
	const { withIndicator } = useDisclosureGroupContext();
	return (
		<DisclosureTrigger
			ref={ref}
			className={className}
			withIndicator={withIndicator}
			{...props}
		/>
	);
};

const DisclosurePanel = ({
	className,
	contentClass,
	...props
}: DisclosurePanelProps & { contentClass?: string }) => {
	return (
		<PrimitiveDisclosurePanel
			data-slot="disclosure-panel"
			className={composeRenderProps(className, (className) =>
				cx(
					"h-(--disclosure-panel-height) overflow-clip text-sm/6 transition-[height] duration-250 ease-(--ease-out) motion-reduce:transition-none",
					className,
				),
			)}
		>
			<div
				data-slot="disclosure-panel-content"
				className={cx(
					"justify-start self-stretch text-pretty disclosure-item-base",
					"text-muted-foreground",
					contentClass,
				)}
			>
				{props.children}
			</div>
		</PrimitiveDisclosurePanel>
	);
};

type IndicatorIcon = {
	type: "icon";
	icon?: string;
};

type IndicatorSign = {
	type: "sign";
};

const DisclosureItemTriggerIndicator = (
	props: (IndicatorIcon | IndicatorSign) & { className?: string },
) => {
	if (props.type === "icon") {
		const icon = props.icon || "ph--caret-down";
		return (
			<span
				aria-hidden
				className={cx(
					"flex text-muted-foreground iconify group-aria-expanded:rotate-180",
					"ease-(--ease-out) duration-200",
					icon,
					props.className,
				)}
			/>
		);
	}
	return (
		<span
			aria-hidden
			className={cx(
				"flex text-muted-foreground relative size-2.5 disclosure-indicator-plus disclosure-indicator-to-minus",
				props.className,
			)}
		/>
	);
};

export {
	DisclosureGroup,
	Disclosure,
	DisclosureTrigger,
	DisclosurePanel,
	DisclosureItem,
	DisclosureItemTrigger,
	DisclosureItemTriggerIndicator,
};
