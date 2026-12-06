import { Button } from "@/components/jk/button";

/** Toutes les variantes du bouton : celles de shadcn, puis les couleurs jk-board. */
export const DemoButton = () => (
	<div className="flex flex-wrap gap-3">
		<Button>Default</Button>
		<Button variant="secondary">Secondary</Button>
		<Button variant="outline">Outline</Button>
		<Button variant="ghost">Ghost</Button>
		<Button variant="destructive">Destructive</Button>
		<Button variant="link">Link</Button>
		<Button variant="success">Success</Button>
		<Button variant="warning">Warning</Button>
		<Button variant="info">Info</Button>
	</div>
);
