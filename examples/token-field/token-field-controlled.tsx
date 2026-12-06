"use client";

import { useState } from "react";
import { TokenField, TokenFieldValue } from "@/components/jk/token-field";

/** Valeur controlee : `value` et `onChange`, et ce que contient la valeur. */
export const TokenFieldControlled = () => {
	const [value, setValue] = useState(
		new TokenFieldValue([
			{ type: "text", text: "Hello " },
			{ type: "token", text: "@username" },
			{ type: "text", text: ", your order " },
			{ type: "token", text: "#48213" },
			{ type: "text", text: " has shipped." },
		]),
	);

	return (
		<div className="flex w-full max-w-lg flex-col gap-3">
			<TokenField label="Message" value={value} onChange={setValue} />
			<dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-xs">
				<dt className="text-muted-foreground">toString()</dt>
				<dd className="font-mono text-title-foreground">{value.toString()}</dd>
				<dt className="text-muted-foreground">tokens</dt>
				<dd className="font-mono text-title-foreground">
					{value.segments
						.filter((s) => s.type === "token")
						.map((s) => s.text)
						.join(" · ") || "—"}
				</dd>
			</dl>
		</div>
	);
};
