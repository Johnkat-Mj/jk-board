import { ListBox, ListBoxItem, ListBoxSection } from "@/components/jk/list-box";

export const ListBoxMultiple = () => {
	return (
		<ListBox
			aria-label="Notifications"
			selectionMode="multiple"
			defaultSelectedKeys={["mentions"]}
			className="max-w-xs"
		>
			<ListBoxSection title="Activity">
				<ListBoxItem id="mentions">Mentions</ListBoxItem>
				<ListBoxItem id="comments">Comments</ListBoxItem>
			</ListBoxSection>
			<ListBoxSection title="Product">
				<ListBoxItem id="releases">Releases</ListBoxItem>
				<ListBoxItem id="digest">Weekly digest</ListBoxItem>
			</ListBoxSection>
		</ListBox>
	);
};
