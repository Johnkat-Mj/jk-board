import { Breadcrumbs, BreadcrumbsItem } from "@/components/jk/breadcrumbs";

export const BreadcrumbsWithIcon = () => {
	return (
		<Breadcrumbs>
			<BreadcrumbsItem href="#">
				<span aria-hidden="true" className="flex iconify ph--house text-xl" />
				Home
			</BreadcrumbsItem>
			<BreadcrumbsItem href="#">
				<span
					aria-hidden="true"
					className="flex iconify ph--link-break text-xl"
				/>
				Navigation
			</BreadcrumbsItem>
			<BreadcrumbsItem>
				<span
					aria-hidden="true"
					className="flex iconify ph--link-simple-horizontal"
				/>
				<span aria-current="page" className="flex">
					Current Page
				</span>
			</BreadcrumbsItem>
		</Breadcrumbs>
	);
};
