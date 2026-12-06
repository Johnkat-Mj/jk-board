"use client";

import { useState } from "react";
import { Toggle } from "@/components/jk/toggle";

/**
 * L'icone et le texte changent avec l'etat (render props `isSelected`).
 * Le nom accessible reste stable (« Like ») : c'est l'etat presse qui est
 * annonce, pas un nouveau libelle.
 */
export const ToggleFavorite = () => {
	const [liked, setLiked] = useState(false);
	const [saved, setSaved] = useState(true);
	return (
		<div className="flex items-center gap-2">
			<Toggle
				variant="outline"
				isSelected={liked}
				onChange={setLiked}
				aria-label="Like"
				className="data-selected:text-rose-500"
			>
				{({ isSelected }) => (
					<>
						<span
							aria-hidden="true"
							className={`iconify ${isSelected ? "ph--heart-fill" : "ph--heart"} size-4`}
						/>
						<span className="tabular-nums">{128 + (isSelected ? 1 : 0)}</span>
					</>
				)}
			</Toggle>
			<Toggle
				variant="outline"
				isSelected={saved}
				onChange={setSaved}
				aria-label="Save"
			>
				{({ isSelected }) => (
					<span
						aria-hidden="true"
						className={`iconify ${isSelected ? "ph--bookmark-simple-fill" : "ph--bookmark-simple"} size-4`}
					/>
				)}
			</Toggle>
			<Toggle variant="outline" isDisabled aria-label="Share (unavailable)">
				<span aria-hidden="true" className="iconify ph--share-network size-4" />
			</Toggle>
		</div>
	);
};
