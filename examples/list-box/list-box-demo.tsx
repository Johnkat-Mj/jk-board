import {
	ListBox,
	ListBoxDescription,
	ListBoxItem,
	ListBoxLabel,
} from "@/components/jk/list-box";

export const ListBoxDemo = () => {
	return (
		<ListBox
			aria-label="Plans"
			selectionMode="single"
			defaultSelectedKeys={["pro"]}
			className="max-w-xs"
		>
			<ListBoxItem id="free" textValue="Free">
				<span className="flex flex-col">
					<ListBoxLabel>Free</ListBoxLabel>
					<ListBoxDescription>For side projects</ListBoxDescription>
				</span>
			</ListBoxItem>
			<ListBoxItem id="pro" textValue="Pro">
				<span className="flex flex-col">
					<ListBoxLabel>Pro</ListBoxLabel>
					<ListBoxDescription>For growing teams</ListBoxDescription>
				</span>
			</ListBoxItem>
			<ListBoxItem id="enterprise" textValue="Enterprise">
				<span className="flex flex-col">
					<ListBoxLabel>Enterprise</ListBoxLabel>
					<ListBoxDescription>Custom contracts</ListBoxDescription>
				</span>
			</ListBoxItem>
		</ListBox>
	);
};
