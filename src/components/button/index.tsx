import { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { type LucideIcon } from "lucide-react";

const VARIANT_STYLES = {
	primary:
		"bg-primary-accent outline-primary-accent text-primary-dark hover:bg-[color-mix(in_oklab,var(--primary-accent)_98%,#000)] hover:outline-[color-mix(in_oklab,var(--primary-accent)_98%,#000)]",
	secondary:
		"bg-primary-dark text-surface outline-primary-dark hover:bg-[color-mix(in_oklab,var(--primary-dark)_92%,#FFF)] hover:outline-[color-mix(in_oklab,var(--primary-dark)_92%,#FFF)]",
	ghost: "outline-border-subtle bg-surface text-primary-dark",
};
export function Button({
	variant = "primary",
	icon,
	iconPosition = "after",
	children,
	className,
	...props
}: { variant?: "primary" | "ghost" | "secondary"; icon?: LucideIcon; iconPosition?: "before" | "after" } & ComponentProps<"button">) {
	const Icon = icon;
	return (
		<button
			className={cn(
				"h-11 px-3.5 rounded-[5px] outline outline-1 outline-offset-[-1px] inline-flex justify-center items-center gap-2 not:disabled:cursor-pointer overflow-hidden font-fira-code text-xs font-normal",
				VARIANT_STYLES[variant],
				className,
			)}
			{...props}>
			{Icon && iconPosition === "before" && <Icon />}
			<span>{children}</span>
			{Icon && iconPosition === "after" && <Icon />}
		</button>
	);
}
