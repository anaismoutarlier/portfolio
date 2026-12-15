import { ComponentProps } from "react";

export function TerminalButton({ children, ...props }: ComponentProps<"button">) {
	return (
		<button
			className="h-12 px-3.5 bg-primary-middle rounded-md outline outline-1 outline-offset-[-1.12px] outline-primary-light inline-flex justify-start items-center overflow-hidden text-neutral-300 text-xs font-normal font-fira-code leading-4 text-nowrap hover:bg-primary-dark cursor-pointer"
			{...props}>
			{children}
		</button>
	);
}
