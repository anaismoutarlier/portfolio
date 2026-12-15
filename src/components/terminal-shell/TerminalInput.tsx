export function TerminalInput() {
	return (
		<div className="self-stretch h-16 pl-4 pr-3 bg-primary-dark rounded-md outline outline-offset-[1px] outline-subtle has-[:focus]:outline-primary-accent inline-flex justify-between items-center gap-6 overflow-hidden">
			<div className="size- flex justify-start items-center gap-3 overflow-hidden">
				<div className="justify-start text-primary-accent text-base font-normal font-fira-code leading-5">visitor@anais:~$</div>
				<input
					className="justify-start text-stone-300 text-base font-normal font-fira-code leading-7 caret-primary-accent [caret-shape:block] border-0 outline-0"
					placeholder="Type a command"
				/>
			</div>
			<div className="size- px-2.5 py-1.5 bg-primary-middle rounded-sm flex justify-start items-start overflow-hidden">
				<div className="justify-start text-nowrap text-neutral-300 text-base font-normal font-fira-code leading-6">↵</div>
			</div>
		</div>
	);
}
