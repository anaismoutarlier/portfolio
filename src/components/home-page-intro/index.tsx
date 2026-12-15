import { Button } from "../button";
import { TerminalInput, TerminalShell } from "../terminal-shell";
import { TerminalButton } from "../terminal-shell/TerminalButton";

const actions = [
	{
		name: "Projects",
		label: "> Projects",
		key: 1,
	},
	{
		name: "About",
		label: "> About",
		key: 2,
	},
	{
		name: "Experience",
		label: "> Experience",
		key: null,
	},
	{
		name: "Contact",
		label: "> Contact",
		key: 3,
	},
	{
		name: "Github",
		label: "> Github ↗",
		key: null,
	},
];

export function HomePageIntro() {
	return (
		<div className="w-full px-4 sm:px-8 md:px-10 lg:px-12 py-10 md:py-20 lg:py-24 flex flex-col md:flex-row justify-center items-center gap-10 gap-4">
			<div className="max-w-md inline-flex flex-col justify-start items-start gap-7 overflow-hidden">
				<div className="self-stretch flex flex-col justify-start items-start gap-2.5">
					<div className="size- inline-flex justify-start items-center gap-2.5 overflow-hidden">
						<div className="size-1.5 bg-primary-accent rounded-full" />
						<div className="justify-start text-neutral-700 text-xs font-normal font-fira-code leading-4 tracking-widest">
							FULL-STACK SOFTWARE ENGINEER
						</div>
					</div>
					<h1 className="text-primary-dark text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal font-agency-fb uppercase tracking-[13%] self-stretch justify-start">
						I build tools for the
						<span className="text-primary-accent">techy</span> and games for the{" "}
						<span className="text-primary-accent">curious</span>.
					</h1>
				</div>
				<div className="self-stretch flex flex-col justify-start items-start gap-2.5">
					<div className="self-stretch justify-start text-stone-600 text-lg font-normal font-sans leading-7">
						From authorization engines and workflow automation to tricky word games, I enjoy making complex systems intuitive,
						reliable, and genuinely useful. Based in California. Building for the web.
					</div>
					<Button>Contact me</Button>
				</div>
			</div>
			<TerminalShell title="anais - navigation">
				<TerminalInput />
				<p className="text-neutral-300 text-base font-normal font-fira-code leading-5">Run a command or choose a shortcut below.</p>
				<div className="flex gap-2 items-center">
					{actions.map(el => (
						<TerminalButton key={el.name}>{el.label}</TerminalButton>
					))}
				</div>
				<div className="flex gap-2 items-center">
					<div className="justify-start text-neutral-300 text-base font-normal font-fira-code leading-6 mr-2">Shortcuts</div>
					{actions
						.filter(el => Boolean(el.key))
						.map(el => (
							<div key={el.name} className="flex justify-start items-center gap-1.5">
								<div className="size-8 p-1.5 bg-stone-300/70 rounded-md flex justify-center items-center gap-3.5 text-primary-dark text-base font-normal font-fira-code leading-5">
									{el.key}
								</div>
								<div className="justify-start text-stone-300 text-sm font-normal font-fira-code leading-5">{el.name}</div>
							</div>
						))}
				</div>
			</TerminalShell>
		</div>
	);
}
