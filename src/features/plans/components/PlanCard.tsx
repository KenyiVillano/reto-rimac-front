import Image from 'next/image';

import type { PricedPlan } from '@/types';

import { getPlanMeta, PLAN_ICON_SRC } from '../constants/planMeta';
import { PlanBenefits } from './PlanBenefits';
import { PlanPrice } from './PlanPrice';

interface PlanCardProps {
	plan: PricedPlan;
	onSelect: (plan: PricedPlan) => void;
}

export const PlanCard = ({ plan, onSelect }: PlanCardProps) => {
	const meta = getPlanMeta(plan.id);
	const titleId = `plan-${plan.id}-title`;

	return (
		<article
			aria-labelledby={titleId}
			className="relative flex h-full w-full flex-col rounded-card bg-white px-8 pt-10 pb-12 shadow-card"
		>
			{meta.recommended ? (
				<span className="mb-2 w-fit rounded-md bg-aqua-400 px-2 py-0.5 font-black text-xs leading-4 tracking-[0.4px]">
					Plan recomendado
				</span>
			) : (
				<span aria-hidden className="mb-2 hidden h-5 md:block" />
			)}

			<div className="flex items-start gap-4">
				<div className="flex flex-1 flex-col gap-6">
					<h3
						id={titleId}
						className="font-black text-2xl leading-8 tracking-[-0.2px]"
					>
						{plan.name}
					</h3>
					<PlanPrice
						price={plan.price}
						finalPrice={plan.finalPrice}
						hasDiscount={plan.hasDiscount}
					/>
				</div>
				<Image
					src={PLAN_ICON_SRC[meta.icon]}
					alt=""
					width={56}
					height={56}
					className="shrink-0"
				/>
			</div>

			<hr className="my-6 border-n-400" />

			<div className="flex-1">
				<PlanBenefits benefits={plan.benefits} highlights={meta.highlights} />
			</div>

			<button
				type="button"
				onClick={() => onSelect(plan)}
				aria-label={`Seleccionar ${plan.name}`}
				className="mt-10 w-full rounded-[32px] bg-cta px-8 py-3.5 font-bold text-lg text-white leading-5 tracking-[0.4px] transition-colors hover:bg-cta-hover focus-visible:outline-2 focus-visible:outline-blueberry focus-visible:outline-offset-2"
			>
				Seleccionar Plan
			</button>
		</article>
	);
};
