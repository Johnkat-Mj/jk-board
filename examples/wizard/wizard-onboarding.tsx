"use client";

import { useState } from "react";
import type { Key } from "react-aria-components";
import { Badge } from "@/components/jk/badge";
import { Button } from "@/components/jk/button";
import { Checkbox, CheckboxGroup } from "@/components/jk/checkbox";
import { Label } from "@/components/jk/input";
import { Radio, RadioGroup } from "@/components/jk/radio";
import { Switch } from "@/components/jk/switch";
import {
	Wizard,
	WizardButtons,
	WizardPanel,
	WizardPanels,
	WizardStep,
	WizardStepList,
} from "@/components/jk/wizard";

/**
 * Non sequentiel (`allowsSelectingIncompleteSteps`) : on va a n'importe
 * quelle etape. Une etape n'est « faite » que lorsqu'elle est remplie, et le
 * bouton final reste desactive tant qu'il en manque une.
 */
export const WizardOnboarding = () => {
	const [step, setStep] = useState<Key>("role");
	const [role, setRole] = useState<string | null>(null);
	const [goals, setGoals] = useState<string[]>([]);
	const [digest, setDigest] = useState(true);

	const completedKeys: Key[] = [];
	if (role) completedKeys.push("role");
	if (goals.length) completedKeys.push("goals");
	completedKeys.push("notifications");
	const ready = completedKeys.length === 3;

	return (
		<div className="w-full max-w-xl rounded-(--radius-lg) border border-border bg-background p-5">
			<Wizard
				selectedKey={step}
				onSelectionChange={setStep}
				allowsSelectingIncompleteSteps
				completedKeys={completedKeys}
			>
				<WizardStepList aria-label="Set up your workspace">
					<WizardStep id="role" description="Who you are">
						Role
					</WizardStep>
					<WizardStep id="goals" description="What you need">
						Goals
					</WizardStep>
					<WizardStep id="notifications" description="Stay informed">
						Notifications
					</WizardStep>
				</WizardStepList>
				<WizardPanels className="min-h-40">
					<WizardPanel id="role">
						<RadioGroup value={role} onChange={setRole}>
							<Label>What best describes you?</Label>
							<Radio value="design">Designer</Radio>
							<Radio value="eng">Engineer</Radio>
							<Radio value="pm">Product manager</Radio>
						</RadioGroup>
					</WizardPanel>
					<WizardPanel id="goals">
						<CheckboxGroup value={goals} onChange={setGoals}>
							<Label>What will you use it for?</Label>
							<Checkbox value="dash">Internal dashboards</Checkbox>
							<Checkbox value="docs">Documentation sites</Checkbox>
							<Checkbox value="saas">A SaaS product</Checkbox>
						</CheckboxGroup>
					</WizardPanel>
					<WizardPanel id="notifications">
						<div className="flex flex-col gap-3">
							<Switch isSelected={digest} onChange={setDigest}>
								Weekly digest
							</Switch>
							<p className="text-muted-foreground">
								Missing steps:{" "}
								{ready ? (
									<Badge variant="success">none</Badge>
								) : (
									["role", "goals"]
										.filter((k) => !completedKeys.includes(k))
										.map((k) => (
											<Badge
												key={k}
												variant="warning"
												className="me-1 capitalize"
											>
												{k}
											</Badge>
										))
								)}
							</p>
						</div>
					</WizardPanel>
				</WizardPanels>
				<WizardButtons>
					{step === "notifications" ? (
						<Button size="sm" isDisabled={!ready}>
							Finish setup
						</Button>
					) : undefined}
				</WizardButtons>
			</Wizard>
		</div>
	);
};
