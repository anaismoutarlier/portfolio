import { Button } from "../button";
import Image from "next/image";

export function PortfolioHeader() {
	return (
		<div className="z-5 w-full pt-4 px-4 sm:px-8 md:px-10 lg:px-12 relative self-stretch relative inline-flex flex-col justify-start items-start">
			<div className="px-6 pt-4 self-stretch relative inline-flex justify-between items-start">
				<div className="absolute inset-0 border-t-1 border-l-1 border-r-1 border border-b-0 border-subtle/30" />
				<div className="inline-flex flex-col justify-start items-start overflow-hidden">
					<span className="justify-start text-primary-light text-xs font-normal font-fira-code leading-3 tracking-wider">
						01 / PORTFOLIO
					</span>
					<h2 className="text-primary-dark text-4xl font-bold font-['Space_Grotesk'] uppercase leading-10">Selected work</h2>
					<p className="text-stone-600 text-xs font-normal font-fira-code leading-4">
						Look through the window of each house to discover a different project.
					</p>
				</div>
				<div className="flex items-center gap-3 overflow-hidden">
					<Button variant="secondary">Browse Project Pages</Button>
					<Button variant="ghost">Pause · P</Button>
				</div>
			</div>
			<div className="pt-8 pl-3 flex flex-col justify-start gap-4 items-start overflow-hidden">
				<div className="inline-flex justify-start items-center gap-3 overflow-hidden">
					<div className="px-1.5 py-[5px] bg-fill-subtle rounded-xs flex justify-start items-center overflow-hidden">
						<span className="justify-start text-primary-dark text-xs font-normal font-fira-code leading-3 tracking-wide">
							FIG. 00
						</span>
					</div>
					<span className="justify-start text-subtle text-xs font-normal font-fira-code leading-3 tracking-wide">
						DEV LANE / STREET ELEVATION
					</span>
				</div>
				<div className="flex flex-col origin-top-left rotate-[-2.40deg]">
					<p className="text-primary-dark text-2xl font-normal font-caveat leading-7">A little street for the things I build.</p>
					<Image src="/pencil-underline.svg" height={9} width={208} alt="" />
				</div>
			</div>
		</div>
	);
}
