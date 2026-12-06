"use client";

import { Toggle } from "@/components/jk/toggle";

const variants = ["default", "outline", "solid"] as const;
const sizes = ["xs", "sm", "default", "lg"] as const;

/** Trois styles, quatre tailles. Cliquer pour voir l'etat actif de chacun. */
export const ToggleVariants = () => {
	return (
		<div className="flex flex-col gap-3">
			{variants.map((variant) => (
				<div key={variant} className="flex items-center gap-2">
					<span className="w-16 font-mono text-xs text-muted-foreground">
						{variant}
					</span>
					{sizes.map((size) => (
						<Toggle
							key={size}
							variant={variant}
							size={size}
							defaultSelected={size === "default"}
							aria-label={`Bold, ${variant} ${size}`}
						>
							<span aria-hidden="true" className="iconify ph--text-b-bold" />
						</Toggle>
					))}
				</div>
			))}
		</div>
	);
};
