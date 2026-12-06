import { Button } from "@/components/jk/button";
import { Card } from "@/components/jk/card";
import { Checkbox } from "@/components/jk/checkbox";
import { Input, Label } from "@/components/jk/input";
import { Link } from "@/components/jk/link";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "@/components/jk/select";
import { Textarea } from "@/components/jk/textarea";

export const ContactForm01 = () => {
	return (
		<div className="max-w-2xl px-4 mx-auto">
			<Card className="p-6 sm:p-8 rounded-ui" size="none">
				<div className="mb-6">
					<h2 className="text-2xl font-semibold text-title-foreground ">
						Get in Touch
					</h2>
					<p className="text-muted-foreground mt-2">
						We'd love to hear from you. Send us a message and we'll respond as
						soon as possible.
					</p>
				</div>
				<form className="grid grid-cols-2 gap-y-6 gap-x-4">
					<Input type="text" placeholder="John" label="First Name *" />
					<Input type="text" placeholder="Doe" label="Last Name *" />

					<Input
						id="email_ad"
						type="email"
						placeholder="john@example.com"
						fieldGroupClass="col-span-full"
						label="Email Address *"
					/>

					<div className="flex flex-col space-y-2 col-span-full">
						<Label>Subject</Label>
						<Select
							aria-label="Subject"
							placeholder="Select…"
							className="w-full"
						>
							<SelectTrigger />
							<SelectContent>
								<SelectItem id="General Inquiry" textValue="General Inquiry">
									General Inquiry
								</SelectItem>
								<SelectItem
									id="Technical Support"
									textValue="Technical Support"
								>
									Technical Support
								</SelectItem>
								<SelectItem id="Sales Question" textValue="Sales Question">
									Sales Question
								</SelectItem>
								<SelectItem id="Partnership" textValue="Partnership">
									Partnership
								</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<Textarea
						fieldGroupClass="col-span-full"
						label="Message *"
						placeholder="Tell us how we can help you..."
						className="h-32 resize-none pt-3"
					/>

					<div className="flex items-center col-span-full">
						<Checkbox id="agree" className="mr-3" isRequired />
						<Label htmlFor="agree" className="text-sm text-foreground">
							I agree to the{" "}
							<Link href="#" className="text-primary hover:underline">
								Terms of Service
							</Link>{" "}
							and{" "}
							<Link href="#" className="text-primary hover:underline">
								Privacy Policy
							</Link>
						</Label>
					</div>
					<div className="flex gap-4 col-span-full">
						<Button type="submit" size="sm" className="justify-center flex-1">
							Send Message
						</Button>
						<Button type="reset" size="sm" variant="outline">
							Clear Form
						</Button>
					</div>
				</form>
			</Card>
		</div>
	);
};
