"use client";

import { useState } from "react";
import type { Key } from "react-aria-components";
import { Button } from "@/components/jk/button";
import { Input } from "@/components/jk/input";
import {
	Wizard,
	WizardButtons,
	WizardPanel,
	WizardPanels,
	WizardStep,
	WizardStepList,
} from "@/components/jk/wizard";

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/**
 * Sequentiel : une etape n'est faite que si son champ est valide, et les
 * etapes suivantes restent desactivees tant que ce n'est pas le cas.
 * Cliquer une etape faite y revient.
 */
export const WizardDemo = () => {
	const [step, setStep] = useState<Key>("details");
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");

	const completedKeys: Key[] = [];
	if (name.trim().length >= 3) {
		completedKeys.push("details");
		if (isEmail(email)) completedKeys.push("members");
	}

	return (
		<div className="w-full max-w-md rounded-(--radius-lg) border border-border bg-background p-5">
			<Wizard
				selectedKey={step}
				onSelectionChange={setStep}
				completedKeys={completedKeys}
			>
				<WizardStepList aria-label="Create project">
					<WizardStep id="details">Details</WizardStep>
					<WizardStep id="members">Members</WizardStep>
					<WizardStep id="review">Review</WizardStep>
				</WizardStepList>
				<WizardPanels className="min-h-28">
					<WizardPanel id="details">
						<Input
							label="Project name"
							placeholder="At least 3 characters"
							value={name}
							onChange={(e) => setName(e.target.value)}
						/>
					</WizardPanel>
					<WizardPanel id="members">
						<Input
							label="Invite by email"
							type="email"
							placeholder="teammate@acme.dev"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>
					</WizardPanel>
					<WizardPanel id="review">
						<dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
							<dt className="text-muted-foreground">Name</dt>
							<dd className="font-medium text-title-foreground">{name}</dd>
							<dt className="text-muted-foreground">Invited</dt>
							<dd className="font-medium text-title-foreground">{email}</dd>
						</dl>
					</WizardPanel>
				</WizardPanels>
				<WizardButtons>
					{step === "review" ? (
						<Button size="sm" onPress={() => alert(`Created ${name}`)}>
							Create project
						</Button>
					) : undefined}
				</WizardButtons>
			</Wizard>
		</div>
	);
};
