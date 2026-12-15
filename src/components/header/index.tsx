import Image from "next/image";
import { cn } from "@/lib/cn";

const statusStyles = {
	open: {
		bg: "bg-[#E6ECDD]",
		text: "text-[#365541]",
		pill: "bg-[#6B8C6C]",
	},
};

const STATUS = "open";

export function Header() {
	return (
		<header className="w-full h-20 px-4 sm:px-8 md:px-12 lg:px-16 relative inline-flex justify-between items-center overflow-hidden">
			<div className="flex justify-start items-center gap-0.5 sm:gap-2 overflow-hidden">
				<Image src="/logo.svg" alt="" height={36} width={36} className="size-6 sm:size-8 md:size-10" />
				<div className="justify-start text-primary-dark text-base sm:text-lg md:text-xl lg:text-2xl font-bold font-sans leading-7">
					anaismoutarlier.dev
				</div>
			</div>
			<div className="flex flex-col sm:flex-row items-end justify-center sm:justify-start sm:items-center sm:gap-3 md:gap-6">
				<div className="justify-start text-subtle text-[10px] sm:text-xs font-normal font-fira-code leading-4 tracking-wide text-right sm:text-left">
					ENGINEERING PORTFOLIO
				</div>
				<div
					className={cn(
						"shrink-0 px-3 py-2 rounded-sm flex justify-start items-center gap-2 overflow-hidden",
						statusStyles[STATUS].bg,
					)}>
					<div className={cn("size-1.5 rounded-full", statusStyles[STATUS].pill)} />
					<div
						className={cn(
							"justify-start text-[10px] sm:text-xs text-nowrap font-normal font-fira-code leading-4",
							statusStyles[STATUS].text,
						)}>
						Open to work
					</div>
				</div>
			</div>
			<div className="w-[96%] h-px absolute left-[2%] bottom-0 bg-subtle-2 bg-stone-300" />
		</header>
	);
}
