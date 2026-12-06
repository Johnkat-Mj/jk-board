"use client";

import { ProgressList, ProgressListItem } from "@/components/jk/progress-list";

/** Vertical, avec descriptions : le suivi d'une livraison. */
export const ProgressListTracking = () => {
	return (
		<div className="w-full max-w-sm rounded-(--radius-lg) border border-border bg-background p-5">
			<p className="text-sm font-semibold text-title-foreground">
				Order #48213
			</p>
			<p className="mb-5 text-sm text-muted-foreground">
				Arrives Thursday, May 14
			</p>
			<ProgressList
				aria-label="Delivery status"
				orientation="vertical"
				selectedKey="transit"
			>
				<ProgressListItem id="placed" description="May 9 · 10:42">
					Order placed
				</ProgressListItem>
				<ProgressListItem id="packed" description="May 10 · Warehouse Lyon">
					Packed
				</ProgressListItem>
				<ProgressListItem
					id="transit"
					description="May 11 · On the way to Paris"
				>
					In transit
				</ProgressListItem>
				<ProgressListItem id="delivered" description="Estimated May 14">
					Delivered
				</ProgressListItem>
			</ProgressList>
		</div>
	);
};
