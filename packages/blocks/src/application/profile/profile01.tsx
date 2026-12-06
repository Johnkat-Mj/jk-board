import { FileTrigger, Button as RACButton } from "react-aria-components";
import { Button, buttonVariants } from "@/components/jk/button";
import { Input, Label } from "@/components/jk/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "@/components/jk/select";
import { Textarea } from "@/components/jk/textarea";

export const Profile01 = () => {
	return (
		<div className="max-w-xl w-full px-4 mx-auto py-5">
			<div className="bg-background rounded-lg shadow border border-border-strong/70 p-6">
				<h3
					className="text-lg font-semibold text-title-foreground  mb-6"
					data-testid="profile-form-title"
				>
					User Profile Form
				</h3>
				<form className="grid grid-cols-2 gap-y-6 gap-x-4" id="profile-form">
					<div className="flex items-center space-x-6 col-span-full">
						<img
							src="/avatar1.webp"
							alt="John Doe"
							width="200"
							height="200"
							className="size-20 rounded-full border-4 border-border-strong"
						/>
						<div>
							<FileTrigger
								acceptedFileTypes={["image/png", "image/jpeg", "image/gif"]}
							>
								<RACButton
									className={buttonVariants({
										variant: "ghost",
										size: "sm",
										className:
											"bg-primary/10 text-primary hover:bg-primary/15 rounded-md w-max",
									})}
								>
									Change Photo
								</RACButton>
							</FileTrigger>
							<p className="text-xs text-muted-foreground mt-1">
								JPG, GIF or PNG. 1MB max.
							</p>
						</div>
					</div>
					<div className="flex flex-col space-y-2">
						<Label htmlFor="first-name">First Name</Label>
						<Input
							type="text"
							id="first-name"
							className="text-sm"
							data-testid="input-first-name"
							defaultValue="John"
						/>
					</div>
					<div className="flex flex-col space-y-2">
						<Label htmlFor="last-name">Last Name</Label>
						<Input
							type="text"
							id="last-name"
							className="text-sm"
							data-testid="input-last-name"
							defaultValue="Doe"
						/>
					</div>

					<div className="flex flex-col space-y-2 col-span-full">
						<Label htmlFor="email">Email Address</Label>
						<Input
							type="email"
							id="email"
							className="text-sm"
							data-testid="input-email"
							defaultValue="john.doe@company.com"
						/>
					</div>

					<div className="flex flex-col space-y-2 col-span-full">
						<Label htmlFor="role">Role</Label>
						<div className="text-sm">
							<Select
								aria-label="role"
								placeholder="Select…"
								className="w-full"
							>
								<SelectTrigger />
								<SelectContent>
									<SelectItem id="Administrator" textValue="Administrator">
										Administrator
									</SelectItem>
									<SelectItem id="Manager" textValue="Manager">
										Manager
									</SelectItem>
									<SelectItem id="Employee" textValue="Employee">
										Employee
									</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>

					<div className="flex flex-col space-y-2 col-span-full">
						<Label htmlFor="bio">Bio</Label>
						<Textarea
							id="bio"
							rows={3}
							placeholder="Tell us about yourself..."
							className="w-full text-sm h-24 resize-none"
							data-testid="textarea-bio"
						></Textarea>
					</div>

					<div className="flex items-center justify-end space-x-3 pt-4 border-t border-border col-span-full">
						<Button type="button" variant="secondary" size="sm">
							Cancel
						</Button>
						<Button type="submit" size="sm">
							Save Changes
						</Button>
					</div>
				</form>
			</div>
		</div>
	);
};
