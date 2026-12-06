import { Avatar } from "@/components/jk/avatar";

export const AvatarPlaceholder = () => {
	return (
		<div className="flex flex-col gap-6">
			<div className="flex items-center gap-4 justify-center flex-wrap">
				<Avatar
					className="bg-primary text-primary-foreground"
					text="JD"
					size="md"
				/>
				<Avatar
					className="bg-secondary text-secondary-foreground"
					text="AB"
					size="md"
				/>
				<Avatar className="bg-success text-white" text="CD" size="md" />
				<Avatar
					className="bg-destructive text-destructive-foreground"
					text="EF"
					size="md"
				/>
				<Avatar text="GH" size="md" />
			</div>
			<div className="flex items-center gap-4 justify-center flex-wrap">
				<Avatar className="bg-primary/10 text-primary" text="JD" size="md" />
				<Avatar
					className="bg-secondary/10 text-secondary"
					text="AB"
					size="md"
				/>
				<Avatar
					className="bg-success/10 text-success-text"
					text="CD"
					size="md"
				/>
				<Avatar
					className="bg-destructive/10 text-destructive-text"
					text="EF"
					size="md"
				/>
				<Avatar text="GH" size="md" />
			</div>
			<div className="flex items-center gap-4 justify-center flex-wrap">
				<Avatar
					className="border bg-transparent border-primary/45 text-primary"
					text="JD"
					size="md"
				/>
				<Avatar
					className="border bg-transparent border-secondary/45 text-secondary"
					text="AB"
					size="md"
				/>
				<Avatar
					className="border bg-transparent border-success/45 text-success-text"
					text="CD"
					size="md"
				/>
				<Avatar
					className="border bg-transparent border-destructive/45 text-destructive-text"
					text="EF"
					size="md"
				/>
				<Avatar
					className="border bg-transparent border-border text-foreground"
					text="GH"
					size="md"
				/>
			</div>
		</div>
	);
};
