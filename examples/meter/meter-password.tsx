"use client";

import { useState } from "react";
import { Input } from "@/components/jk/input";
import { Meter } from "@/components/jk/meter";

const score = (pw: string) => {
	let s = 0;
	if (pw.length >= 8) s++;
	if (pw.length >= 12) s++;
	if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
	if (/\d/.test(pw)) s++;
	if (/[^A-Za-z0-9]/.test(pw)) s++;
	return s;
};

const words = ["Too short", "Weak", "Fair", "Good", "Strong", "Excellent"];

/**
 * Une valeur ou « haut = bien » : `highIsGood` inverse les couleurs, et
 * `valueLabel` remplace le pourcentage par un mot.
 */
export const MeterPassword = () => {
	const [pw, setPw] = useState("");
	const s = score(pw);
	return (
		<div className="flex w-full max-w-xs flex-col gap-3">
			<Input
				label="Password"
				type="password"
				value={pw}
				onChange={(e) => setPw(e.target.value)}
				placeholder="At least 12 characters"
			/>
			<Meter
				label="Strength"
				value={s}
				maxValue={5}
				valueLabel={words[s]}
				highIsGood
				thresholds={{ warning: 40, destructive: 60 }}
				size="sm"
			/>
		</div>
	);
};
