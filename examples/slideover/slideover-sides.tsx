"use client";

import { Button } from "@/components/jk/button";
import {
	Slideover,
	SlideoverBody,
	SlideoverContent,
	SlideoverDescription,
	SlideoverHeader,
	SlideoverTitle,
} from "@/components/jk/slideover";

const sides = ["top", "right", "bottom", "left"] as const;

export const SlideoverSides = () => {
	return (
		<div className="flex flex-wrap gap-2">
			{sides.map((side) => (
				<Slideover key={side}>
					<Button variant="outline" size="sm" className="capitalize">
						{side}
					</Button>
					<SlideoverContent side={side}>
						<SlideoverHeader>
							<SlideoverTitle>Panel from the {side}</SlideoverTitle>
							<SlideoverDescription>
								Closes with Escape, a click outside or the close button.
							</SlideoverDescription>
						</SlideoverHeader>
						<SlideoverBody>
							<p className="text-sm text-muted-foreground">
								Use <code>side</code> to choose the edge, and{" "}
								<code>isFloat={"{false}"}</code> to attach the panel to it.
							</p>
						</SlideoverBody>
					</SlideoverContent>
				</Slideover>
			))}
		</div>
	);
};
