"use client";

import { useState } from "react";
import { Button } from "@/components/jk/button";
import { ProgressList, ProgressListItem } from "@/components/jk/progress-list";

const steps = [
	{ id: "cart", label: "Cart" },
	{ id: "shipping", label: "Shipping" },
	{ id: "payment", label: "Payment" },
	{ id: "review", label: "Review" },
];

/** Un tunnel de commande. Les etapes avant la courante sont faites. */
export const ProgressListDemo = () => {
	const [index, setIndex] = useState(2);
	return (
		<div className="flex w-full max-w-lg flex-col items-center gap-6">
			<ProgressList
				aria-label="Checkout"
				items={steps}
				selectedKey={steps[index].id}
				className="w-full"
			>
				{(step) => <ProgressListItem>{step.label}</ProgressListItem>}
			</ProgressList>
			<div className="flex gap-2">
				<Button
					size="sm"
					variant="outline"
					isDisabled={index === 0}
					onPress={() => setIndex(index - 1)}
				>
					Back
				</Button>
				<Button
					size="sm"
					isDisabled={index === steps.length - 1}
					onPress={() => setIndex(index + 1)}
				>
					Continue
				</Button>
			</div>
		</div>
	);
};
