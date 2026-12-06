import { Meter } from "@/components/jk/meter";

export const MeterDemo = () => {
	return (
		<div className="flex w-full max-w-sm flex-col gap-6">
			<Meter label="Storage" value={42} />
			<Meter label="API quota" value={78} />
			<Meter label="Bandwidth" value={95} />
		</div>
	);
};
