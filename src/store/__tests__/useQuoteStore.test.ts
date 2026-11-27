import type { PricedPlan, QuoteFormData, User } from '@/types';

import { initialQuoteState, useQuoteStore } from '../useQuoteStore';

const form: QuoteFormData = {
	documentType: 'DNI',
	documentNumber: '12345678',
	phone: '987654321',
};

const user: User = {
	firstName: 'Rocío',
	lastName: 'Miranda Díaz',
	fullName: 'Rocío Miranda Díaz',
	birthDate: '1990-04-02',
	age: 36,
};

const plan: PricedPlan = {
	id: 'plan-en-casa',
	name: 'Plan en Casa',
	price: 39,
	benefits: [],
	maxAge: 60,
	finalPrice: 39,
	hasDiscount: false,
};

describe('useQuoteStore', () => {
	beforeEach(() => useQuoteStore.setState(initialQuoteState));

	it('inicia una cotización limpiando selección previa', () => {
		useQuoteStore.setState({ target: 'other', selectedPlan: plan });
		useQuoteStore.getState().startQuote(form, user);

		const state = useQuoteStore.getState();
		expect(state.form).toEqual(form);
		expect(state.user).toEqual(user);
		expect(state.target).toBeNull();
		expect(state.selectedPlan).toBeNull();
	});

	it('cambiar el destinatario reinicia el plan elegido', () => {
		useQuoteStore.getState().selectPlan(plan);
		useQuoteStore.getState().setTarget('me');

		expect(useQuoteStore.getState().target).toBe('me');
		expect(useQuoteStore.getState().selectedPlan).toBeNull();
	});

	it('guarda el plan seleccionado y permite reiniciar', () => {
		useQuoteStore.getState().selectPlan(plan);
		expect(useQuoteStore.getState().selectedPlan).toEqual(plan);

		useQuoteStore.getState().reset();
		expect(useQuoteStore.getState()).toMatchObject(initialQuoteState);
	});
});
