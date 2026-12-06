"use client";

import { Button, type ButtonProps } from "@/components/jk/button";

export type FieldButtonProps = ButtonProps;

/** Bouton d'icone pose dans un champ : `ghost`, taille icone par defaut. */
export const FieldButton = ({
	variant = "ghost",
	size = "icon-sm",
	...props
}: FieldButtonProps) => <Button variant={variant} size={size} {...props} />;
