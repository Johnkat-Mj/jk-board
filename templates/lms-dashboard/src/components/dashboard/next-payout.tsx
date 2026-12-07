import { Button } from "#/components/jk/button";
import { Meter } from "#/components/jk/meter";
import { cents, payout } from "#/data/lms";
import { Panel } from "./panel";

const total = payout.available + payout.settling;

export function NextPayout() {
	return (
		<Panel title="Next payout" className="gap-3">
			<div>
				<p className="text-3xl font-semibold tracking-tight text-title-foreground tabular-nums">
					{cents.format(total)}
				</p>
				<p className="mt-1 text-sm text-muted-foreground">
					{payout.date}, to account ending in {payout.account}
				</p>
			</div>
			<Meter
				aria-label="Available now, out of the next payout"
				value={payout.available}
				maxValue={total}
				variant="primary"
				showValue={false}
				className="mt-2"
			/>
			<dl className="mt-2 flex flex-col gap-3 text-sm">
				<div className="flex justify-between gap-3">
					<dt>Available now</dt>
					<dd className="font-medium text-title-foreground tabular-nums">
						{cents.format(payout.available)}
					</dd>
				</div>
				<div className="flex justify-between gap-3">
					<dt>Settles by {payout.settlingBy}</dt>
					<dd className="font-medium text-title-foreground tabular-nums">
						{cents.format(payout.settling)}
					</dd>
				</div>
			</dl>
			<Button variant="outline" className="mt-auto max-sm:mt-3">
				Pay out available
			</Button>
		</Panel>
	);
}
