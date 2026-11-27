import { renderHook, waitFor } from '@testing-library/react';

import { initialQuoteState, useQuoteStore } from '@/store/useQuoteStore';

import { useRequireQuote } from '../useRequireQuote';

const replace = jest.fn();

jest.mock('next/navigation', () => ({
	useRouter: () => ({ replace, push: jest.fn() }),
}));

describe('useRequireQuote', () => {
	beforeEach(() => {
		replace.mockClear();
		useQuoteStore.setState(initialQuoteState);
	});

	it('redirige al inicio cuando no hay usuario', async () => {
		const { result } = renderHook(() =>
			useRequireQuote((state) => Boolean(state.user)),
		);

		await waitFor(() => expect(replace).toHaveBeenCalledWith('/'));
		expect(result.current.ready).toBe(false);
	});

	it('permite el acceso cuando se cumple el requisito', async () => {
		useQuoteStore.setState({
			user: {
				firstName: 'Rocío',
				lastName: 'Miranda',
				fullName: 'Rocío Miranda',
				birthDate: '1990-04-02',
				age: 36,
			},
		});

		const { result } = renderHook(() =>
			useRequireQuote((state) => Boolean(state.user)),
		);

		await waitFor(() => expect(result.current.ready).toBe(true));
		expect(replace).not.toHaveBeenCalled();
	});
});
