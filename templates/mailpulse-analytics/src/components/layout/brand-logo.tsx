export function BrandLogo() {
	return (
		<a
			href="/"
			className="flex items-center gap-1.5"
			aria-label="MailPulse home"
		>
			<span className="flex size-5.5 items-center justify-center rounded-md bg-primary text-primary-foreground">
				<span
					aria-hidden="true"
					className="iconify ph--envelope-simple-fill size-3.5"
				/>
			</span>
			<span className="text-base font-medium tracking-tight text-title-foreground">
				MailPulse
			</span>
		</a>
	);
}
