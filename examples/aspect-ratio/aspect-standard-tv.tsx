import { AspectRatio } from "@/components/jk/aspect-ratio";

export const AspectStandardTv = () => {
	return (
		<AspectRatio aspect="standard-tv">
			<img
				src="/images/img2.webp"
				className="w-full h-full object-cover rounded-lg"
				width="2400"
				alt="Sample artwork by Johnnathan Tshibangu"
			/>
		</AspectRatio>
	);
};
