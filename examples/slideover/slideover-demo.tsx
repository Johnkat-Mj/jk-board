"use client";

import { Button } from "@/components/jk/button";
import { Checkbox, CheckboxLabel } from "@/components/jk/checkbox";
import { Description, Input } from "@/components/jk/input";
import {
	Slideover,
	SlideoverBody,
	SlideoverClose,
	SlideoverContent,
	SlideoverDescription,
	SlideoverFooter,
	SlideoverHeader,
	SlideoverTitle,
} from "@/components/jk/slideover";

export const SlideoverDemo = () => {
	return (
		<Slideover>
			<Button variant="outline" size="sm">
				Edit Settings
			</Button>
			<SlideoverContent>
				{({ close }) => (
					<>
						<SlideoverHeader>
							<SlideoverTitle>Update User Settings</SlideoverTitle>
							<SlideoverDescription>
								Adjust your preferences and configurations here.
							</SlideoverDescription>
						</SlideoverHeader>
						<SlideoverBody className="space-y-4">
							<Input label="Username" placeholder="johndoe" />
							<Input
								type="email"
								label="Email"
								placeholder="johndoe@gmail.com"
							/>

							<Checkbox>
								<CheckboxLabel>Enable notifications</CheckboxLabel>
								<Description>Receive updates and alerts via email.</Description>
							</Checkbox>
						</SlideoverBody>
						<SlideoverFooter>
							<SlideoverClose size="sm">Cancel</SlideoverClose>
							<Button size="sm" onPress={close} type="submit">
								Save
							</Button>
						</SlideoverFooter>
					</>
				)}
			</SlideoverContent>
		</Slideover>
	);
};
