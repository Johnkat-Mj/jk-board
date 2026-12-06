import type { ReactNode } from "react";

/** En-tete commun des sections de la carte : titre, sous-titre, contenu a droite. */
export function SectionHeading({
	id,
	title,
	description,
	aside,
}: {
	/** Identifiant du titre, pour `aria-labelledby` sur la section. */
	id: string;
	title: string;
	description: string;
	aside?: ReactNode;
}) {
	return (
		<div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
			<div className="flex min-w-0 flex-col gap-1">
				<h2 id={id} className="text-base font-medium text-title-foreground">
					{title}
				</h2>
				<p className="text-sm text-muted-foreground">{description}</p>
			</div>
			{aside}
		</div>
	);
}
