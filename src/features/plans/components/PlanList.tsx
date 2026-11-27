'use client';

import { useRef, useState } from 'react';

import Image from 'next/image';

import type { PricedPlan } from '@/types';

import { PlanCard } from './PlanCard';

interface PlanListProps {
	plans: PricedPlan[];
	onSelect: (plan: PricedPlan) => void;
}

/**
 * Desktop: fila de tarjetas centradas.
 * Mobile: slider con scroll-snap (swipe nativo) y paginación "1 / N".
 */
export const PlanList = ({ plans, onSelect }: PlanListProps) => {
	const trackRef = useRef<HTMLUListElement>(null);
	const [index, setIndex] = useState(0);
	const last = plans.length - 1;

	const getStep = () => {
		const track = trackRef.current;
		const item = track?.firstElementChild as HTMLElement | null;
		if (!track || !item) return 0;
		const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
		return item.offsetWidth + gap;
	};

	const goTo = (next: number) => {
		const target = Math.min(Math.max(next, 0), last);
		trackRef.current?.scrollTo({
			left: target * getStep(),
			behavior: 'smooth',
		});
		setIndex(target);
	};

	const handleScroll = () => {
		const step = getStep();
		if (!trackRef.current || step === 0) return;
		setIndex(Math.round(trackRef.current.scrollLeft / step));
	};

	if (plans.length === 0) {
		return (
			<p className="text-center text-base leading-7">
				No encontramos planes disponibles para tu edad.
			</p>
		);
	}

	return (
		<div>
			<ul
				ref={trackRef}
				onScroll={handleScroll}
				aria-label="Planes disponibles"
				className="flex snap-x snap-mandatory scroll-px-12 gap-4 overflow-x-auto px-12 pt-5 pb-8 [scrollbar-width:none] md:flex-wrap md:justify-center md:gap-8 md:overflow-visible md:px-0 md:pt-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
			>
				{plans.map((plan) => (
					<li
						key={plan.id}
						className="w-[calc(100vw-96px)] max-w-[320px] shrink-0 snap-center md:w-[288px] md:max-w-none"
					>
						<PlanCard plan={plan} onSelect={onSelect} />
					</li>
				))}
			</ul>

			{plans.length > 1 && (
				<div className="mt-4 flex items-center justify-center gap-4 md:hidden">
					<button
						type="button"
						onClick={() => goTo(index - 1)}
						disabled={index === 0}
						aria-label="Plan anterior"
						className="rounded-full disabled:cursor-not-allowed"
					>
						<Image
							src={
								index === 0 ? '/icons/arrow-prev.svg' : '/icons/arrow-next.svg'
							}
							alt=""
							width={32}
							height={32}
							className={index === 0 ? undefined : 'rotate-180'}
						/>
					</button>
					<p
						aria-live="polite"
						className="text-base leading-6 tracking-[0.2px]"
					>
						{index + 1} / {plans.length}
					</p>
					<button
						type="button"
						onClick={() => goTo(index + 1)}
						disabled={index === last}
						aria-label="Plan siguiente"
						className="rounded-full disabled:cursor-not-allowed"
					>
						<Image
							src={
								index === last
									? '/icons/arrow-prev.svg'
									: '/icons/arrow-next.svg'
							}
							alt=""
							width={32}
							height={32}
							className={index === last ? 'rotate-180' : undefined}
						/>
					</button>
				</div>
			)}
		</div>
	);
};
