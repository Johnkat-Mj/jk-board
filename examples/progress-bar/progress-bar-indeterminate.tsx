"use client";

import { Description, Label } from "@/components/jk/input";
import {
	ProgressBar,
	ProgressBarHeader,
	ProgressBarTrack,
} from "@/components/jk/progress-bar";

/**
 * Duree inconnue : `isIndeterminate`. Le lecteur d'ecran annonce « en cours »
 * sans pourcentage. Sous mouvement reduit, la barre ne bouge plus.
 */
export const ProgressBarIndeterminate = () => {
	return (
		<ProgressBar isIndeterminate className="w-full max-w-sm text-primary">
			<ProgressBarHeader>
				<Label>Syncing your workspace…</Label>
			</ProgressBarHeader>
			<ProgressBarTrack size="sm" />
			<Description>This can take a minute for large workspaces.</Description>
		</ProgressBar>
	);
};
