import { Button as RACButton } from "react-aria-components/Button";
import { Disclosure, DisclosurePanel } from "react-aria-components/Disclosure";
import { Avatar } from "@/components/jk/avatar";
import { Breadcrumbs, BreadcrumbsItem } from "@/components/jk/breadcrumbs";
import { Button } from "@/components/jk/button";
import { Icon } from "@/components/jk/icon";
import {
	Input,
	InputGroup,
	InputLeading,
	InputTrailing,
} from "@/components/jk/input";
import { Keyboard } from "@/components/jk/keyboard";
import {
	Menu,
	MenuContent,
	MenuHeader,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuTrigger,
} from "@/components/jk/menu";
import { ProgressBar, ProgressBarTrack } from "@/components/jk/progress-bar";
import {
	SidebarBase,
	SidebarOverlayElement,
	SidebarProvider,
	SidebarToggler,
} from "@/components/jk/sidebar";
import { cx } from "@/lib/utils";

const items = [
	{ id: "01", text: "Dashboard", icon: "ph--squares-four", isActive: true },
	{ id: "02", text: "Inbox", icon: "ph--tray" },
	{ id: "03", text: "My Tasks", icon: "ph--check-square" },
	{
		id: "04",
		text: "Projects",
		icon: "ph--folder",
		items: ["Website Redesign", "Mobile App", "API Integration"],
	},
	{ id: "05", text: "Reports", icon: "ph--chart-bar" },
	{ id: "06", text: "Settings", icon: "ph--gear" },
];

const workspaces = [
	{ name: "Flexiwind Pro", dot: "bg-sky-600 dark:bg-sky-400" },
	{ name: "RK Kit", dot: "bg-purple-600 dark:bg-purple-400" },
	{ name: "RK UI", dot: "bg-indigo-600 dark:bg-indigo-400" },
];

const linkClass =
	"group flex items-center rounded-ui hover:brightness-[0.98] active:brightness-100 text-muted-foreground fx-active:text-title-foreground fx-active:bg-surface ring ring-transparent fx-active:ring-input/50 hover:bg-surface h-9";

const NavGroup = ({ item }: { item: (typeof items)[number] }) => {
	return (
		<li className="flex flex-col w-full">
			<Disclosure className="flex w-full flex-col">
				{({ isExpanded }) => (
					<>
						<RACButton
							slot="trigger"
							className={cx(
								linkClass,
								"gap-3.5 pl-3 pr-3 text-sm outline-hidden data-focus-visible:ring-ring",
							)}
						>
							<span className="flex items-center gap-3.5 flex-1">
								<span
									aria-hidden="true"
									className={cx("iconify size-4", item.icon)}
								/>
								<span className="truncate">{item.text}</span>
							</span>
							<Icon
								name="ph--caret-down"
								className={cx(
									"size-3.5 transition-transform",
									isExpanded && "rotate-180",
								)}
							/>
						</RACButton>
						<DisclosurePanel>
							<ul className="ml-5 border-l border-border-strong/80 pl-1 flex flex-col space-y-1 mt-1">
								{item.items?.map((child) => (
									<li key={child}>
										<a
											href="/"
											className="rounded-ui flex items-center text-muted-foreground hover:bg-surface h-9 px-3 text-sm"
										>
											{child}
										</a>
									</li>
								))}
							</ul>
						</DisclosurePanel>
					</>
				)}
			</Disclosure>
		</li>
	);
};

export const Sidebar10 = () => {
	return (
		<SidebarProvider>
			<SidebarOverlayElement className="md:hidden invisible opacity-0 fx-open:visible fx-open:opacity-100 ease-linear transition-[opacity,visibility] duration-200 z-50" />
			<SidebarBase className="fixed h-dvh overflow-hidden w-11/12 max-w-72 md:w-72 transition-[translate,visibility] -translate-x-full fx-open:translate-x-0 md:translate-x-0 md:transition-none bg-background border-r border-input/40 z-50 flex flex-col">
				<div className="flex flex-col gap-4 py-4 w-full flex-1 overflow-hidden">
					<div className="px-6 h-max flex">
						<span className="size-8 d-flex-place-center bg-primary rounded-sm">
							<svg
								aria-hidden="true"
								className="size-5 text-primary-foreground"
								width="553"
								height="553"
								viewBox="0 0 553 553"
								fill="currentColor"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									d="M481.749 50.0439C505.676 39.5719 533 57.2231 533 85.3984V138.658C533 159.197 516.518 178.892 492.788 185.605C462.86 194.072 425.008 209.43 397.361 237.488C357.828 277.611 333.78 330.507 309.238 374.237C283.916 419.359 257.031 457.516 211.177 479.877C166.76 501.537 107.535 515.512 61.9404 523.736C40.2339 527.652 20 510.74 20 486.759V449.633C20.0001 428.679 36.1714 411.275 57.0693 409.74L79.0049 408.129C84.3302 407.738 89.5933 406.739 94.6914 405.151L137.944 391.681C143.756 389.871 149.306 387.31 154.455 384.064L159.405 380.943C176.822 369.966 191.117 354.696 200.921 336.605L201.384 335.742L207.755 323.755L208.043 323.212L208.298 322.652L208.301 322.645C208.304 322.637 208.31 322.625 208.317 322.608C208.333 322.574 208.358 322.521 208.392 322.448C208.458 322.303 208.559 322.081 208.694 321.787C208.965 321.199 209.369 320.322 209.896 319.187C210.952 316.915 212.498 313.613 214.445 309.526C218.343 301.347 223.831 290.06 230.188 277.632C243.118 252.359 258.917 223.821 272.004 206.589C315.733 149.009 351.421 120.819 421.717 79.6416C438.406 69.8655 460.129 59.5063 481.749 50.0439Z"
									fill="white"
									stroke="black"
									strokeWidth="40"
									className="fill-transparent stroke-current"
								/>
								<path
									d="M0 30C0 13.4315 13.4315 0 30 0H186.5C199.479 0 210 10.5213 210 23.5C210 36.4787 199.479 47 186.5 47H66C57.7157 47 51 53.7157 51 62V184.5C51 198.583 39.5833 210 25.5 210C11.4167 210 0 198.583 0 184.5V30Z"
									fill="currentColor"
								/>
								<path
									d="M553 523C553 539.569 539.569 553 523 553H366.5C353.521 553 343 542.479 343 529.5C343 516.521 353.521 506 366.5 506H487C495.284 506 502 499.284 502 491V368.5C502 354.417 513.417 343 527.5 343C541.583 343 553 354.417 553 368.5V523Z"
									fill="currentColor"
								/>
							</svg>
						</span>
					</div>
					<div className="px-6 flex w-full">
						<InputGroup>
							<Input
								variant="unstyled"
								aria-label="Search"
								placeholder="Search"
								className="ps-9 pe-10"
							/>
							<InputLeading absolute>
								<Icon
									name="ph--magnifying-glass"
									className="text-muted-foreground opacity-80"
								/>
							</InputLeading>
							<InputTrailing absolute className="[--right-space:4px]">
								<Keyboard className="text-xs">/</Keyboard>
							</InputTrailing>
						</InputGroup>
					</div>
					<nav className="px-6 py-4 flex flex-col overflow-hidden overflow-y-auto flex-1">
						<ul className="space-y-1">
							{items.map((item) =>
								item.items ? (
									<NavGroup key={item.id} item={item} />
								) : (
									<li key={item.id}>
										<a
											href="/"
											data-state={item.isActive ? "active" : "inactive"}
											className={cx(linkClass, "gap-3.5 pl-3 pr-4")}
										>
											<Icon name={item.icon} />
											<span className="text-sm">{item.text}</span>
										</a>
									</li>
								),
							)}
						</ul>
						<div className="mt-5">
							<p className="text-muted-foreground text-sm font-normal mx-2">
								Workspaces
							</p>
							<div className="mt-4 space-y-1">
								{workspaces.map((workspace) => (
									<a
										key={workspace.name}
										href="/"
										className="group flex items-center rounded-ui h-9 justify-start gap-3.5 px-4 text-muted-foreground hover:bg-muted/70 hover:text-title-foreground"
									>
										<span
											className={cx(
												"block size-2 mr-1 rounded-full",
												workspace.dot,
											)}
										/>
										<span className="text-sm truncate">{workspace.name}</span>
									</a>
								))}
							</div>
						</div>
					</nav>
					<div className="px-6 flex flex-col h-max space-y-4">
						<div className="flex flex-col p-4 rounded-ui relative bg-muted/60 ring-1 ring-border">
							<Button
								aria-label="Dismiss panel"
								variant="ghost"
								size="icon-xs"
								className="absolute right-3 top-3"
							>
								<Icon name="ph--x" className="size-3" />
							</Button>
							<div className="block text-title-foreground font-semibold text-sm">
								Your credits are out of usage
							</div>
							<p className="text-muted-foreground text-sm mt-0.5">
								Upgrade your plan to get more credits
							</p>
							<div className="mt-2 mb-1">
								<ProgressBar
									aria-label="Credits used"
									maxValue={40}
									value={35}
									className="text-warning"
								>
									<ProgressBarTrack />
								</ProgressBar>
							</div>
							<Button variant="outline" size="sm" className="w-max">
								<span className="text-primary">Upgrade plan</span>
							</Button>
						</div>
						<Menu>
							<MenuTrigger
								aria-label="Profile"
								className="group flex items-center w-full gap-2.5 px-2 h-10 rounded-ui hover:bg-muted/70 text-left"
							>
								<Avatar
									className="bg-primary text-primary-foreground"
									size="xs"
									text="JK"
									radius="default"
								/>
								<span className="text-sm">Johnkat MJ</span>
								<Icon name="ph--caret-up-bold" className="size-3.5 ml-auto" />
							</MenuTrigger>
							<MenuContent
								popover={{ placement: "top start" }}
								className="w-60"
							>
								<MenuHeader separator>
									<div className="flex items-center gap-x-3 px-2 pt-2 pb-1">
										<Avatar
											className="bg-primary text-primary-foreground"
											size="sm"
											text="JK"
											radius="default"
										/>
										<div className="flex items-start flex-col">
											<h4 className="font-semibold text-title-foreground text-sm">
												Johnkat MJ
											</h4>
											<span className="text-xs font-normal text-muted-foreground">
												johnkatmj@gmail.com
											</span>
										</div>
									</div>
								</MenuHeader>
								<MenuItem>
									<MenuIcon aria-hidden="true">
										<Icon name="ph--pencil" />
									</MenuIcon>
									<MenuLabel>Edit Profile</MenuLabel>
								</MenuItem>
								<MenuItem>
									<MenuIcon aria-hidden="true">
										<Icon name="ph--password" />
									</MenuIcon>
									<MenuLabel>Password</MenuLabel>
								</MenuItem>
								<MenuItem>
									<MenuIcon aria-hidden="true">
										<Icon name="ph--wallet" />
									</MenuIcon>
									<MenuLabel>Billing</MenuLabel>
								</MenuItem>
								<MenuItem variant="destructive">
									<MenuIcon aria-hidden="true">
										<Icon name="ph--sign-out" className="text-current" />
									</MenuIcon>
									<MenuLabel>Logout</MenuLabel>
								</MenuItem>
							</MenuContent>
						</Menu>
					</div>
				</div>
			</SidebarBase>
			<main className="overflow-hidden overflow-y-auto h-dvh bg-background md:pl-72">
				<header className="w-full flex h-15 sticky top-0 z-30 border-b border-border-strong/50 bg-background">
					<div className="flex items-center justify-between w-full h-full px-4">
						<div className="flex items-center gap-3">
							<div className="flex md:hidden pr-2 relative before:absolute before:inset-y-2 before:right-0 before:w-0.5 before:bg-border">
								<SidebarToggler aria-label="Open sidebar" className="-ml-2">
									<Icon name="ph--door-open" />
								</SidebarToggler>
							</div>
							<div className="text-sm">
								<Breadcrumbs>
									<BreadcrumbsItem href="/">
										<Icon name="ph--house" className="size-3.5" />
									</BreadcrumbsItem>
									<BreadcrumbsItem>
										<Icon name="ph--link-break" className="size-3.5 mr-1" />
										Dashboard
									</BreadcrumbsItem>
								</Breadcrumbs>
							</div>
						</div>
					</div>
				</header>
			</main>
		</SidebarProvider>
	);
};
