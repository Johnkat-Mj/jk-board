import { FileTrigger, Button as RACButton } from "react-aria-components";
import { Button, buttonVariants } from "@/components/jk/button";
import { Card } from "@/components/jk/card";
import { Input, Label } from "@/components/jk/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "@/components/jk/select";
import { Textarea } from "@/components/jk/textarea";

export const ProfileForm01 = () => {
	return (
		<div className="max-w-xl w-full px-4 mx-auto">
			<Card className="p-6 rounded-ui" size="none">
				<h3 className="text-lg font-semibold text-title-foreground  mb-6">
					User Profile Form
				</h3>
				<form className="grid grid-cols-2 gap-y-6 gap-x-4" id="profile-form">
					<div className="flex items-center space-x-6 col-span-full">
						<img
							src="https://avatars.githubusercontent.com/u/34010260?v=4"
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
											"bg-primary/10 text-primary hover:bg-primary/15 rounded-ui w-max",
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
					<Input id="first-name" label="First Name" placeholder="John" />
					<Input id="last-name" label="Last Name" placeholder="Doe" />

					<Input
						id="email"
						type="email"
						label="Email Address"
						placeholder="johndoe@gmail.com"
						group-wrapper-class="col-span-full"
					/>

					<div className="flex flex-col space-y-2 ">
						<Label>Role</Label>
						<Select aria-label="Role" placeholder="Select…" className="w-full">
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

					<Textarea
						id="bio"
						label="Bio"
						rows={3}
						placeholder="Tell us about yourself..."
						className="h-24 pt-3 resize-none"
						group-wrapper-class="col-span-full"
					/>

					<div className="flex items-center justify-end space-x-3 pt-4 border-t border-border col-span-full">
						<Button type="button" size="sm" className="" variant="outline">
							Cancel
						</Button>
						<Button type="submit" size="sm">
							Save Changes
						</Button>
					</div>
				</form>
			</Card>
		</div>
	);
};
