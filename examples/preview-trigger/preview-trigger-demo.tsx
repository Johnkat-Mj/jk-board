"use client";

import { Button } from "@/components/jk/button";
import { Link } from "@/components/jk/link";
import {
	PreviewContent,
	PreviewTrigger,
} from "@/components/jk/preview-trigger";

const people = {
	maya: {
		name: "Maya Chen",
		handle: "mayachen",
		bio: "UI engineer. Accessibility, design systems, and too much coffee.",
		followers: "12.4k",
	},
	charles: {
		name: "Charles Webb",
		handle: "cwebb",
		bio: "Docs and developer experience at Acme.",
		followers: "3.1k",
	},
};

function Mention({ id }: { id: keyof typeof people }) {
	const p = people[id];
	return (
		<PreviewTrigger>
			<Link href="#" className="font-medium text-primary">
				@{p.handle}
			</Link>
			<PreviewContent>
				<div className="flex items-center gap-3">
					<span
						aria-hidden="true"
						className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted font-semibold text-title-foreground"
					>
						{p.name[0]}
					</span>
					<div className="min-w-0">
						<p className="truncate font-semibold text-title-foreground">
							{p.name}
						</p>
						<p className="text-xs text-muted-foreground">
							@{p.handle} · {p.followers} followers
						</p>
					</div>
					<Button size="xs" className="ms-auto">
						Follow
					</Button>
				</div>
				<p className="mt-3 text-sm">{p.bio}</p>
			</PreviewContent>
		</PreviewTrigger>
	);
}

/**
 * Survoler ou tabuler sur une mention : l'apercu s'ouvre apres un delai. Tab
 * entre dans l'apercu (le bouton Follow est atteignable), Echap le ferme.
 */
export const PreviewTriggerDemo = () => {
	return (
		<p className="max-w-md text-sm leading-7">
			Shipped the new color picker with help from <Mention id="maya" /> and{" "}
			<Mention id="charles" />. Thanks both!
		</p>
	);
};
