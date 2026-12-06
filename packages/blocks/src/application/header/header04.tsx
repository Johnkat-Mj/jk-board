import { Avatar } from "@/components/jk/avatar";
import { Button } from "@/components/jk/button";
import { Icon } from "@/components/jk/icon";

export const Header04 = () => {
	return (
		<header className="sticky top-0 z-50 bg-background  border-b border-border">
			<div className="max-w-7xl mx-auto px-4 sm:px-6">
				<div className="flex items-center justify-between h-16">
					<div className="flex items-center gap-8">
						<a href="/" className="flex items-center gap-2.5">
							<div className="size-8 bg-primary text-white rounded-lg d-flex-place-center">
								<Icon name="ph--cube" className="size-4.5" />
							</div>
							<span className="font-bold text-lg text-foreground hidden sm:inline">
								Flowboard
							</span>
						</a>
						<nav className="hidden md:flex items-center gap-1">
							<Button
								variant="ghost"
								size="sm"
								className="text-foreground font-medium"
							>
								Dashboard
							</Button>
							<Button
								variant="ghost"
								size="sm"
								className="text-muted-foreground"
							>
								Analytics
							</Button>
							<Button
								variant="ghost"
								size="sm"
								className="text-muted-foreground"
							>
								Settings
							</Button>
							<Button
								variant="ghost"
								size="sm"
								className="text-muted-foreground"
							>
								Help
							</Button>
						</nav>
					</div>
					<div className="flex items-center gap-3">
						<Button variant="ghost" size="icon-sm" className="relative">
							<Icon name="ph--bell" className="size-5" />
							<span className="absolute top-1.5 right-1.5 size-1.5 bg-destructive rounded-full"></span>
						</Button>
						<Avatar src="/avatar2.webp" alt="User" size="sm" radius="full" />
					</div>
				</div>
			</div>
		</header>
	);
};
