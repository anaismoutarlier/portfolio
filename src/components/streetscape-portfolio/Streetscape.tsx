"use client";

import { useEffect, useRef, useState } from "react";
import { StreetscapeSlice } from "./StreetscapeSlice";
export function StreetscapeScroller() {
	const containerRef = useRef<HTMLDivElement>(null);
	const firstSetRef = useRef<HTMLDivElement>(null);
	const animationFrameRef = useRef<number | null>(null);
	const lastTimestampRef = useRef<number | null>(null);
	const singleSetWidthRef = useRef(0);
	const suppressClickRef = useRef(false);
	const [isHoverPaused, setIsHoverPaused] = useState(false);

	useEffect(() => {
		const container = containerRef.current;
		const firstSet = firstSetRef.current;
		if (!container || !firstSet) {
			return;
		}

		const updateSingleSetWidth = () => {
			singleSetWidthRef.current = firstSet.scrollWidth;
		};

		updateSingleSetWidth();

		const resizeObserver = new ResizeObserver(() => {
			updateSingleSetWidth();
		});

		resizeObserver.observe(firstSet);

		return () => {
			resizeObserver.disconnect();
		};
	}, []);

	useEffect(() => {
		const container = containerRef.current;
		if (!container || isHoverPaused) {
			if (animationFrameRef.current !== null) {
				window.cancelAnimationFrame(animationFrameRef.current);
				animationFrameRef.current = null;
			}
			lastTimestampRef.current = null;
			return;
		}

		const speedPxPerSecond = 48;

		const step = (timestamp: number) => {
			if (lastTimestampRef.current === null) {
				lastTimestampRef.current = timestamp;
			}

			const deltaSeconds = (timestamp - lastTimestampRef.current) / 1000;
			lastTimestampRef.current = timestamp;

			container.scrollLeft += speedPxPerSecond * deltaSeconds;

			const singleSetWidth = singleSetWidthRef.current;
			console.log(singleSetWidth, container.scrollLeft, container.scrollWidth);
			if (singleSetWidth > 0 && container.scrollLeft >= singleSetWidth) {
				container.scrollLeft -= singleSetWidth;
			}

			animationFrameRef.current = window.requestAnimationFrame(step);
		};

		animationFrameRef.current = window.requestAnimationFrame(step);

		return () => {
			if (animationFrameRef.current !== null) {
				window.cancelAnimationFrame(animationFrameRef.current);
				animationFrameRef.current = null;
			}
			lastTimestampRef.current = null;
		};
	}, [isHoverPaused]);

	const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
		if (!suppressClickRef.current) {
			return;
		}

		suppressClickRef.current = false;
		event.preventDefault();
		event.stopPropagation();
	};

	return (
		<section className="z-3 w-full relative">
			<div className="absolute left-0 w-full bg-norepeat bg-cover h-[782px] -top-[60%] bg-[url('/sky-sketch-background.svg')] bg-blue" />
			<div
				ref={containerRef}
				// onMouseEnter={() => setIsHoverPaused(true)}
				// onMouseLeave={() => {
				// 	setIsHoverPaused(false);
				// }}
				onClickCapture={handleClickCapture}
				onDragStartCapture={event => event.preventDefault()}
				className={`flex w-full select-none overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
				style={{
					// touchAction: "pan-y",
					userSelect: "none",
					WebkitUserSelect: "none",
				}}>
				<div ref={firstSetRef} className="shrink-0">
					<StreetscapeSlice />
				</div>

				<div className="shrink-0" aria-hidden="true">
					<StreetscapeSlice />
				</div>
			</div>
		</section>
	);
}
