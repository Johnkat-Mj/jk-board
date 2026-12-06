import { Avatar } from "@/components/jk/avatar";

export const AvatarDemo = () => {
	return (
		<div className="flex items-center gap-4 justify-center flex-wrap">
			<Avatar
				src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
				alt="User avatar"
				size="md"
			/>
			<Avatar
				className="bg-primary text-primary-foreground"
				text="JD"
				size="md"
			/>
			<Avatar className="bg-primary/10 text-primary" text="AB" size="md" />
			<Avatar
				className="border bg-transparent border-primary/45 text-primary"
				text="CD"
				size="md"
			/>
		</div>
	);
};
