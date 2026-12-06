import { Button } from "@/components/jk/button";
import {
	Card,
	CardBody,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/jk/card";

export const CardDemo = () => {
	return (
		<Card className="w-full max-w-md">
			<CardHeader className="border-b border-border">
				<CardTitle>Card Title</CardTitle>
				<CardDescription>Card description goes here</CardDescription>
			</CardHeader>
			<CardBody className="bg-surface-background rounded-ui py-14 my-4">
				<span />
			</CardBody>
			<CardFooter className="flex gap-2 justify-end border-t border-border">
				<Button variant="outline" size="sm">
					Cancel
				</Button>
				<Button size="sm">Save</Button>
			</CardFooter>
		</Card>
	);
};
