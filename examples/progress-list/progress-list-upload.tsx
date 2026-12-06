"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/jk/button";
import { Label } from "@/components/jk/input";
import {
	ProgressBar,
	ProgressBarHeader,
	ProgressBarTrack,
	ProgressBarValue,
} from "@/components/jk/progress-bar";
import { ProgressList, ProgressListItem } from "@/components/jk/progress-list";

const steps = [
	{ id: "upload", label: "Upload", done: "Uploaded" },
	{ id: "process", label: "Process", done: "Processed" },
	{ id: "publish", label: "Publish", done: "Published" },
];

/**
 * Composition : la liste d'etapes, et une barre de progression pour l'etape
 * courante. Les deux annoncent leur etat aux lecteurs d'ecran.
 */
export const ProgressListUpload = () => {
	const [run, setRun] = useState({ step: 0, pct: 0, running: false });

	useEffect(() => {
		if (!run.running) return;
		const t = setInterval(() => {
			setRun((r) => {
				if (r.pct < 100) return { ...r, pct: Math.min(100, r.pct + 10) };
				const step = r.step + 1;
				return { step, pct: 0, running: step < steps.length };
			});
		}, 120);
		return () => clearInterval(t);
	}, [run.running]);

	const done = run.step >= steps.length;
	const current = steps[Math.min(run.step, steps.length - 1)];

	return (
		<div className="flex w-full max-w-md flex-col gap-6">
			<ProgressList
				aria-label="Publishing"
				selectedKey={done ? "live" : current.id}
			>
				{steps.map((s, i) => (
					<ProgressListItem key={s.id} id={s.id}>
						{done || i < run.step ? s.done : s.label}
					</ProgressListItem>
				))}
				<ProgressListItem id="live">Live</ProgressListItem>
			</ProgressList>
			<ProgressBar value={done ? 100 : run.pct}>
				<ProgressBarHeader>
					<Label>{done ? "All done" : `${current.label}…`}</Label>
					<ProgressBarValue />
				</ProgressBarHeader>
				<ProgressBarTrack />
			</ProgressBar>
			<Button
				size="sm"
				className="self-start"
				isDisabled={run.running}
				onPress={() => setRun({ step: 0, pct: 0, running: true })}
			>
				{done ? "Run again" : run.running ? "Publishing…" : "Start"}
			</Button>
		</div>
	);
};
