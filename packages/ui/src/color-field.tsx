"use client";

import {
	ColorField as RACColorField,
	type ColorFieldProps as RACColorFieldProps,
	Input as RACInput,
	type ValidationResult,
} from "react-aria-components/ColorField";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "@/lib/utils";
import {
	Description,
	FieldError,
	type InputSize,
	inputVariants,
	Label,
} from "./input";

export interface ColorFieldProps extends RACColorFieldProps {
	label?: string;
	description?: string;
	errorMessage?: string | ((validation: ValidationResult) => string);
	placeholder?: string;
	size?: Exclude<InputSize, "none">;
	/** Element affiche dans le champ, a gauche (par exemple un ColorSwatch). */
	prefix?: React.ReactNode;
}

/**
 * Saisie d'une couleur en texte : hexadecimal par defaut, ou un seul canal
 * avec `channel` (« red », « hue »...) et `colorSpace`. Les fleches haut/bas
 * incrementent la valeur.
 */
export function ColorField({
	label,
	description,
	errorMessage,
	placeholder,
	size = "md",
	prefix,
	className,
	...props
}: ColorFieldProps) {
	return (
		<RACColorField
			{...props}
			data-slot="control"
			className={composeRenderProps(className, (className) =>
				cx("group flex flex-col gap-2", className),
			)}
		>
			{label && <Label>{label}</Label>}
			<div className="relative flex items-center">
				{prefix && (
					<span className="pointer-events-none absolute inset-s-2.5 flex items-center">
						{prefix}
					</span>
				)}
				<RACInput
					placeholder={placeholder}
					className={inputVariants({
						size,
						className: cx(
							"w-full font-mono tabular-nums uppercase placeholder:normal-case",
							prefix ? "ps-10" : "",
						),
					})}
				/>
			</div>
			{description && <Description>{description}</Description>}
			<FieldError>{errorMessage}</FieldError>
		</RACColorField>
	);
}
