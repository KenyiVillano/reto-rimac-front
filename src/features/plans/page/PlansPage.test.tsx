import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { getPlans } from '@/api/services/plans.service';
import { initialQuoteState, useQuoteStore } from '@/store/useQuoteStore';

import { PlansPage } from './PlansPage';

const push = jest.fn();

jest.mock('next/navigation', () => ({
	useRouter: () => ({ push, replace: jest.fn() }),
}));

jest.mock('@/api/services/plans.service', () => ({
	getPlans: jest.fn(),
}));

const mockedGetPlans = jest.mocked(getPlans);

const PLANS_DTO = [
	{ name: 'Plan en Casa', price: 39, description: ['Beneficio A'], age: 60 },
	{
		name: 'Plan en Casa y Clínica',
		price: 99,
		description: ['Beneficio B'],
		age: 70,
	},
	{ name: 'Plan en Casa + Bienestar', price: 70, description: ['C'], age: 25 },
];

describe('PlansPage', () => {
	beforeEach(() => {
		push.mockClear();
		mockedGetPlans.mockResolvedValue(PLANS_DTO);
		useQuoteStore.setState({
			...initialQuoteState,
			form: {
				documentType: 'DNI',
				documentNumber: '12345678',
				phone: '987654321',
			},
			user: {
				firstName: 'Rocío',
				lastName: 'Miranda Díaz',
				fullName: 'Rocío Miranda Díaz',
				birthDate: '1990-04-02',
				age: 36,
			},
		});
	});

	it('saluda al usuario y no muestra planes hasta elegir una opción', async () => {
		render(<PlansPage />);

		expect(
			await screen.findByRole('heading', {
				name: 'Rocío ¿Para quién deseas cotizar?',
			}),
		).toBeInTheDocument();
		expect(screen.queryByRole('article')).not.toBeInTheDocument();
	});

	it('muestra solo los planes permitidos para la edad al elegir "Para mí"', async () => {
		render(<PlansPage />);
		await userEvent.click(await screen.findByLabelText(/Para mí/));

		const cards = await screen.findAllByRole('article');
		expect(cards).toHaveLength(2);
		expect(
			screen.queryByText('Plan en Casa + Bienestar'),
		).not.toBeInTheDocument();
		expect(within(cards[0]).getByText('$39 al mes')).toBeInTheDocument();
	});

	it('aplica 5% de descuento con "Para alguien más" y navega al resumen', async () => {
		render(<PlansPage />);
		await userEvent.click(await screen.findByLabelText(/Para alguien más/));

		const [first] = await screen.findAllByRole('article');
		expect(within(first).getByText('$37.05 al mes')).toBeInTheDocument();
		expect(within(first).getByText('$39 antes')).toBeInTheDocument();

		await userEvent.click(
			within(first).getByRole('button', { name: 'Seleccionar Plan en Casa' }),
		);
		expect(useQuoteStore.getState().selectedPlan?.finalPrice).toBe(37.05);
		expect(push).toHaveBeenCalledWith('/resumen');
	});

	it('permite reintentar si falla la carga de planes', async () => {
		mockedGetPlans.mockRejectedValueOnce(new Error('Error de red'));
		render(<PlansPage />);
		await userEvent.click(await screen.findByLabelText(/Para mí/));

		await userEvent.click(
			await screen.findByRole('button', { name: 'Reintentar' }),
		);
		expect(await screen.findAllByRole('article')).toHaveLength(2);
	});
});
