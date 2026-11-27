import { render, screen, waitFor } from '@testing-library/react';

import { initialQuoteState, useQuoteStore } from '@/store/useQuoteStore';

import { SummaryPage } from './SummaryPage';

const replace = jest.fn();

jest.mock('next/navigation', () => ({
	useRouter: () => ({ push: jest.fn(), replace }),
}));

const user = {
	firstName: 'Rocío',
	lastName: 'Miranda Díaz',
	fullName: 'Rocío Miranda Díaz',
	birthDate: '1990-04-02',
	age: 36,
};

describe('SummaryPage', () => {
	beforeEach(() => {
		replace.mockClear();
		useQuoteStore.setState(initialQuoteState);
	});

	it('muestra los datos del formulario, del API y el plan elegido', async () => {
		useQuoteStore.setState({
			form: {
				documentType: 'DNI',
				documentNumber: '12345678',
				phone: '987654321',
			},
			user,
			target: 'other',
			selectedPlan: {
				id: 'plan-en-casa-y-clinica',
				name: 'Plan en Casa y Clínica',
				price: 99,
				benefits: [],
				maxAge: 70,
				finalPrice: 94.05,
				hasDiscount: true,
			},
		});

		render(<SummaryPage />);

		expect(
			await screen.findByRole('heading', { name: 'Resumen del seguro' }),
		).toBeInTheDocument();
		expect(screen.getByText('Rocío Miranda Díaz')).toBeInTheDocument();
		expect(screen.getByText('12345678')).toBeInTheDocument();
		expect(screen.getByText('987654321')).toBeInTheDocument();
		expect(screen.getByText('Plan en Casa y Clínica')).toBeInTheDocument();
		expect(screen.getByText('$94.05 al mes')).toBeInTheDocument();
	});

	it('vuelve a planes si hay usuario pero no se eligió un plan', async () => {
		useQuoteStore.setState({ user });
		render(<SummaryPage />);
		await waitFor(() => expect(replace).toHaveBeenCalledWith('/planes'));
	});

	it('vuelve al inicio si no hay datos', async () => {
		render(<SummaryPage />);
		await waitFor(() => expect(replace).toHaveBeenCalledWith('/'));
	});
});
