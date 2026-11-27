import { create } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';

import type { PricedPlan, QuoteFormData, QuoteTarget, User } from '@/types';

interface QuoteState {
	form: QuoteFormData | null;
	user: User | null;
	target: QuoteTarget | null;
	selectedPlan: PricedPlan | null;
}

interface QuoteActions {
	startQuote: (form: QuoteFormData, user: User) => void;
	setTarget: (target: QuoteTarget) => void;
	selectPlan: (plan: PricedPlan) => void;
	reset: () => void;
}

export type QuoteStore = QuoteState & QuoteActions;

export const initialQuoteState: QuoteState = {
	form: null,
	user: null,
	target: null,
	selectedPlan: null,
};

export const useQuoteStore = create<QuoteStore>()(
	devtools(
		persist(
			(set) => ({
				...initialQuoteState,
				startQuote: (form, user) =>
					set({ form, user, target: null, selectedPlan: null }),
				setTarget: (target) => set({ target, selectedPlan: null }),
				selectPlan: (selectedPlan) => set({ selectedPlan }),
				reset: () => set(initialQuoteState),
			}),
			{
				name: 'rimac-quote',
				storage: createJSONStorage(() => sessionStorage),
			},
		),
		{ name: 'QuoteStore', enabled: process.env.NODE_ENV === 'development' },
	),
);
