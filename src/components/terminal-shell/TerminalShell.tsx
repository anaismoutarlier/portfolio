import { cn } from "@/lib/cn";
import { PropsWithChildren } from "react";

export function TerminalShell({ className, children, title }: { className?: string; title: string } & PropsWithChildren) {
	return (
		<div
			className={cn(
				"min-w-lg max-w-2xl bg-primary-dark rounded-2xl shadow-[0px_16.799999237060547px_33.599998474121094px_-11.199999809265137px_rgba(37,40,32,0.16)] inline-flex flex-col justify-start items-start overflow-hidden",
				className,
			)}>
			<div className="w-full px-6 py-5 bg-primary-middle inline-flex gap-6 justify-between items-center overflow-hidden">
				<div className="flex items-center gap-1.5 overflow-hidden">
					{/* Control pills */}
					<div className="size-2.5 bg-[#A77D63] rounded-full" />
					<div className="size-2.5 bg-[#C4A777] rounded-full" />
					<div className="size-2.5 bg-[#85A27F] rounded-full" />
				</div>
				<div className="justify-start text-neutral-300 text-base font-normal font-fira-code leading-5">{title}</div>
				<div className="justify-start text-primary-accent text-sm font-normal font-fira-code leading-4 tracking-wider">
					INTERACTIVE
				</div>
			</div>
			<div className="w-full p-8 flex flex-col justify-start items-start gap-5 overflow-hidden">{children}</div>
		</div>
	);
}
