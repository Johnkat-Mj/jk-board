"use client";

import { useState } from "react";
import type { Selection } from "react-aria-components";
import { buttonVariants } from "@/components/jk/button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/jk/menu";

/**
 * Le meme menu, cinq indicateurs. La place de l'indicateur est reservee sur
 * chaque item : selectionner ne decale jamais les libelles.
 */
export const MenuIndicators = () => {
	const [checked, setChecked] = useState<Selection>(new Set(["grid", "ruler"]));
	const [radio, setRadio] = useState<Selection>(new Set(["comfortable"]));

	return (
		<div className="flex flex-wrap gap-2">
			{/* Multiple : une case a cocher sur chaque item. */}
			<Menu>
				<MenuTrigger
					className={buttonVariants({ variant: "outline", size: "sm" })}
				>
					Checkbox
				</MenuTrigger>
				<MenuContent
					selectionMode="multiple"
					selectedKeys={checked}
					onSelectionChange={setChecked}
					indicator="checkbox"
					className="min-w-44"
				>
					<MenuItem id="grid">Show grid</MenuItem>
					<MenuItem id="ruler">Show ruler</MenuItem>
					<MenuItem id="guides">Show guides</MenuItem>
				</MenuContent>
			</Menu>

			{/* Single : un bouton radio sur chaque item. */}
			<Menu>
				<MenuTrigger
					className={buttonVariants({ variant: "outline", size: "sm" })}
				>
					Radio
				</MenuTrigger>
				<MenuContent
					selectionMode="single"
					selectedKeys={radio}
					onSelectionChange={setRadio}
					disallowEmptySelection
					indicator="radio"
					className="min-w-44"
				>
					<MenuItem id="compact">Compact</MenuItem>
					<MenuItem id="comfortable">Comfortable</MenuItem>
					<MenuItem id="spacious">Spacious</MenuItem>
				</MenuContent>
			</Menu>

			{/* Defauts : point en single, coche en multiple, a gauche. */}
			<Menu>
				<MenuTrigger
					className={buttonVariants({ variant: "outline", size: "sm" })}
				>
					Default (dot)
				</MenuTrigger>
				<MenuContent
					selectionMode="single"
					selectedKeys={radio}
					onSelectionChange={setRadio}
					disallowEmptySelection
					className="min-w-44"
				>
					<MenuItem id="compact">Compact</MenuItem>
					<MenuItem id="comfortable">Comfortable</MenuItem>
					<MenuItem id="spacious">Spacious</MenuItem>
				</MenuContent>
			</Menu>

			{/* Coche a droite. */}
			<Menu>
				<MenuTrigger
					className={buttonVariants({ variant: "outline", size: "sm" })}
				>
					Check at end
				</MenuTrigger>
				<MenuContent
					selectionMode="multiple"
					selectedKeys={checked}
					onSelectionChange={setChecked}
					indicator="check"
					indicatorPosition="end"
					className="min-w-44"
				>
					<MenuItem id="grid">Show grid</MenuItem>
					<MenuItem id="ruler">Show ruler</MenuItem>
					<MenuItem id="guides">Show guides</MenuItem>
				</MenuContent>
			</Menu>

			{/* Marque personnalisee. */}
			<Menu>
				<MenuTrigger
					className={buttonVariants({ variant: "outline", size: "sm" })}
				>
					Custom mark
				</MenuTrigger>
				<MenuContent
					selectionMode="multiple"
					selectedKeys={checked}
					onSelectionChange={setChecked}
					indicatorPosition="end"
					indicatorIcon={
						<span className="iconify ph--check-circle-fill size-4 text-success" />
					}
					className="min-w-44"
				>
					<MenuItem id="grid">Show grid</MenuItem>
					<MenuItem id="ruler">Show ruler</MenuItem>
					<MenuItem id="guides">Show guides</MenuItem>
				</MenuContent>
			</Menu>
		</div>
	);
};
