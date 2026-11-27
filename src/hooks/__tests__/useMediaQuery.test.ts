import { act, renderHook } from '@testing-library/react';

import { DESKTOP_QUERY, useMediaQuery } from '../useMediaQuery';

type Listener = () => void;

const mockMatchMedia = (initial: boolean) => {
	let matches = initial;
	const listeners = new Set<Listener>();
	window.matchMedia = jest.fn().mockImplementation((query: string) => ({
		get matches() {
			return matches;
		},
		media: query,
		addEventListener: (_: string, listener: Listener) =>
			listeners.add(listener),
		removeEventListener: (_: string, listener: Listener) =>
			listeners.delete(listener),
	}));
	return (next: boolean) => {
		matches = next;
		for (const listener of listeners) listener();
	};
};

describe('useMediaQuery', () => {
	const original = window.matchMedia;

	afterEach(() => {
		window.matchMedia = original;
	});

	it('devuelve false cuando no existe matchMedia', () => {
		const { result } = renderHook(() => useMediaQuery(DESKTOP_QUERY));
		expect(result.current).toBe(false);
	});

	it('refleja la media query y reacciona a sus cambios', () => {
		const setMatches = mockMatchMedia(true);
		const { result } = renderHook(() => useMediaQuery(DESKTOP_QUERY));
		expect(result.current).toBe(true);

		act(() => setMatches(false));
		expect(result.current).toBe(false);
	});
});
