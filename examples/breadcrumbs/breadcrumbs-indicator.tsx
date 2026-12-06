import { Breadcrumbs, BreadcrumbsItem } from "@/components/jk/breadcrumbs";

export const BreadcrumbsIndicator = () => {
	return (
		<div className="flex flex-col w-full space-y-6">
			<Breadcrumbs
				className=" text-muted-foreground"
				activeClass="px-1.5 py-px rounded-full border border-border-strong bg-subtle text-title-foreground font-semibold"
			>
				<BreadcrumbsItem
					href="#"
					className="ease-linear hover:text-subtitle-foreground px-1.5 py-px border border-border rounded-full"
				>
					Home
				</BreadcrumbsItem>
				<BreadcrumbsItem
					href="#"
					className="ease-linear hover:text-subtitle-foreground px-1.5 py-px border border-border rounded-full"
				>
					Navigation
				</BreadcrumbsItem>
				<BreadcrumbsItem>Current Page</BreadcrumbsItem>
			</Breadcrumbs>
			<Breadcrumbs
				className="text-muted-foreground"
				activeClass="px-1.5 py-px rounded-full border text-white bg-primary border-primary font-semibold"
			>
				<BreadcrumbsItem
					href="#"
					className="ease-linear hover:text-subtitle-foreground px-1.5 py-px border border-border rounded-full"
				>
					Home
				</BreadcrumbsItem>
				<BreadcrumbsItem
					href="#"
					className="ease-linear hover:text-subtitle-foreground px-1.5 py-px border border-border rounded-full"
				>
					Navigation
				</BreadcrumbsItem>
				<BreadcrumbsItem>Current Page</BreadcrumbsItem>
			</Breadcrumbs>
			<Breadcrumbs
				className="text-muted-foreground"
				activeClass="gap-x-1.5 text-background font-semibold px-1.5 py-px rounded-full bg-title-foreground"
			>
				<BreadcrumbsItem
					href="#"
					className="ease-linear hover:text-subtitle-foreground gap-x-1.5 px-1.5 py-px rounded-full bg-subtle hover:bg-muted"
				>
					<span aria-hidden="true" className="flex iconify ph--house text-xl" />
					Home
				</BreadcrumbsItem>
				<BreadcrumbsItem
					href="#"
					className="ease-linear hover:text-subtitle-foreground gap-x-1.5 px-1.5 py-px rounded-full bg-subtle hover:bg-muted"
				>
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
					Current Page
				</BreadcrumbsItem>
			</Breadcrumbs>
		</div>
	);
};
