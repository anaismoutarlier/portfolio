import Image from "next/image";
import { projects } from "@/data/projects";

export function StreetscapeSlice() {
	return (
		<div className="relative">
			<Image src="/streetscape.png" className="relative z-2" alt="" width={2172} height={724} />
			{projects.map(el => (
				<Image
					key={el.name}
					src={el.windowImg.src}
					alt={el.title}
					className="absolute z-1"
					style={{ left: el.windowImg.position.x, top: el.windowImg.position.y }}
					width={el.windowImg.dimensions.width}
					height={el.windowImg.dimensions.height}
				/>
			))}
		</div>
	);
}
