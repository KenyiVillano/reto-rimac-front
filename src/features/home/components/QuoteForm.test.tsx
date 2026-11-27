import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { getUser } from '@/api/services/user.service';
import { initialQuoteState, useQuoteStore } from '@/store/useQuoteStore';

import { QuoteForm } from './QuoteForm';

const push = jest.fn();

jest.mock('next/navigation', () => ({
	useRouter: () => ({ push, replace: jest.fn() }),
}));

jest.mock('@/api/services/user.service', () => ({
	getUser: jest.fn(),
}));

const mockedGetUser = jest.mocked(getUser);

const fillValidForm = async () => {
	const user = userEvent.setup();
	await user.type(screen.getByLabelText('Número de documento'), '12345678');
	await user.type(screen.getByLabelText('Celular'), '987654321');
	await user.click(screen.getByLabelText('Acepto la Política de Privacidad'));
	await user.click(
		screen.getByLabelText('Acepto la Política Comunicaciones Comerciales'),
	);
	await user.click(screen.getByRole('button', { name: 'Cotiza aquí' }));
};

describe('QuoteForm', () => {
	beforeEach(() => {
		push.mockClear();
		mockedGetUser.mockReset();
		useQuoteStore.setState(initialQuoteState);
	});

	it('muestra errores si se envía vacío y no consulta el API', async () => {
		render(<QuoteForm />);
		await userEvent.click(screen.getByRole('button', { name: 'Cotiza aquí' }));

		expect(
			await screen.findByText('Ingresa tu número de documento'),
		).toBeInTheDocument();
		expect(
			screen.getByText('Ingresa tu número de celular'),
		).toBeInTheDocument();
		expect(
			screen.getByText('Debes aceptar la Política de Privacidad'),
		).toBeInTheDocument();
		expect(mockedGetUser).not.toHaveBeenCalled();
	});

	it('solo permite dígitos en el celular', async () => {
		render(<QuoteForm />);
		const phone = screen.getByLabelText('Celular');
		await userEvent.type(phone, '9ab87');
		expect(phone).toHaveValue('987');
	});

	it('consulta el usuario, guarda los datos y navega a planes', async () => {
		mockedGetUser.mockResolvedValue({
			name: 'Rocío',
			lastName: 'Miranda Díaz',
			birthDay: '02-04-1990',
		});
		render(<QuoteForm />);
		await fillValidForm();

		await waitFor(() => expect(push).toHaveBeenCalledWith('/planes'));
		const { form, user } = useQuoteStore.getState();
		expect(form).toEqual({
			documentType: 'DNI',
			documentNumber: '12345678',
			phone: '987654321',
		});
		expect(user?.fullName).toBe('Rocío Miranda Díaz');
	});

	it('muestra un mensaje si falla el API', async () => {
		mockedGetUser.mockRejectedValue(new Error('Servicio no disponible'));
		render(<QuoteForm />);
		await fillValidForm();

		expect(
			await screen.findByText('Servicio no disponible'),
		).toBeInTheDocument();
		expect(push).not.toHaveBeenCalled();
	});
});
