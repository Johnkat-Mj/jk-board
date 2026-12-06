import { Textarea } from "@/components/jk/textarea";

export const TextareaDemo = () => {
	return (
		<Textarea
			label="Message"
			placeholder="Tell us how we can help…"
			rows={4}
			fieldGroupClass="w-full max-w-sm"
		/>
	);
};
