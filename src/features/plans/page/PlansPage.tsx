'use client';

import { useMemo } from 'react';

import { useRouter } from 'next/navigation';

import type { PricedPlan } from '@/types';

import { ErrorState } from '@/components/feedback/ErrorState';
import { BackButton } from '@/components/navigation/BackButton';
import { QuoteStepper } from '@/components/navigation/QuoteStepper';
import { ROUTES } from '@/constants/routes';
import { useRequireQuote } from '@/hooks/useRequireQuote';
import { useQuoteStore } from '@/store/useQuoteStore';

import { PlanList } from '../components/PlanList';
import { PlanListSkeleton } from '../components/PlanListSkeleton';
import { QuoteTargetSelector } from '../components/QuoteTargetSelector';
import { usePlans } from '../hooks/usePlans';
import { getVisiblePlans } from '../utils/plans.utils';

export const PlansPage = () => {
	const router = useRouter();
	const { ready } = useRequireQuote((state) => Boolean(state.user));
	const user = useQuoteStore((state) => state.user);
	const target = useQuoteStore((state) => state.target);
	const setTarget = useQuoteStore((state) => state.setTarget);
	const selectPlan = useQuoteStore((state) => state.selectPlan);

	const { state, retry } = usePlans(ready);

	const visiblePlans = useMemo(() => {
		if (!user || !target || state.status !== 'success') return [];
		return getVisiblePlans(state.data, user.age, target);
	}, [state, user, target]);

	const handleSelectPlan = (plan: PricedPlan) => {
		selectPlan(plan);
		router.push(ROUTES.summary);
	};

	if (!ready || !user) return null;

	return (
		<>
			<QuoteStepper currentStep={1} backHref={ROUTES.home} />

			<main className="mx-auto max-w-[928px] pt-8 pb-20 md:px-6 md:pt-10 lg:px-0">
				<BackButton href={ROUTES.home} className="hidden md:flex" />

				<section
					aria-labelledby="plans-title"
					className="flex flex-col gap-8 px-6 md:mt-14 md:px-0"
				>
					<header className="flex flex-col gap-2 md:text-center">
						<h1
							id="plans-title"
							className="font-bold text-[28px] leading-9 tracking-[-0.2px] md:mx-auto md:max-w-[544px] md:text-[40px] md:leading-12 md:tracking-[-0.6px]"
						>
							{user.firstName} ¿Para quién deseas cotizar?
						</h1>
						<p className="text-base leading-7 tracking-[0.1px]">
							Selecciona la opción que se ajuste más a tus necesidades.
						</p>
					</header>

					<QuoteTargetSelector value={target} onChange={setTarget} />
				</section>

				{target && (
					<section aria-label="Planes" className="mt-5 md:mt-5">
						{state.status === 'error' ? (
							<div className="px-6 md:px-0">
								<ErrorState message={state.error} onRetry={retry} />
							</div>
						) : state.status === 'success' ? (
							<PlanList
								key={target}
								plans={visiblePlans}
								onSelect={handleSelectPlan}
							/>
						) : (
							<PlanListSkeleton />
						)}
					</section>
				)}
			</main>
		</>
	);
};
