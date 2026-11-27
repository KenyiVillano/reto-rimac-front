'use client';

import { BackButton } from '@/components/navigation/BackButton';
import { QuoteStepper } from '@/components/navigation/QuoteStepper';
import { ROUTES } from '@/constants/routes';
import { useRequireQuote } from '@/hooks/useRequireQuote';
import { useQuoteStore } from '@/store/useQuoteStore';

import { SummaryCard } from '../components/SummaryCard';

export const SummaryPage = () => {
	const user = useQuoteStore((state) => state.user);
	const form = useQuoteStore((state) => state.form);
	const plan = useQuoteStore((state) => state.selectedPlan);

	const { ready } = useRequireQuote(
		(state) => Boolean(state.user && state.form && state.selectedPlan),
		user ? ROUTES.plans : ROUTES.home,
	);

	if (!ready || !user || !form || !plan) return null;

	return (
		<>
			<div className="hidden md:block">
				<QuoteStepper currentStep={2} backHref={ROUTES.plans} />
			</div>

			<main className="mx-auto flex max-w-[928px] flex-col gap-8 px-6 pt-8 pb-16 md:pt-16 md:pb-28 lg:px-0">
				<BackButton href={ROUTES.plans} className="hidden md:flex" />

				<div className="flex flex-col gap-10 md:gap-12">
					<h1 className="px-5 font-bold text-[32px] leading-10 tracking-[-0.6px] md:px-0 md:text-[40px] md:leading-12">
						Resumen del seguro
					</h1>
					<SummaryCard user={user} form={form} plan={plan} />
				</div>
			</main>
		</>
	);
};
