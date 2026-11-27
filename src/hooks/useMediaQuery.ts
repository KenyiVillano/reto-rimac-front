'use client';

import { useCallback, useSyncExternalStore } from 'react';

/** Breakpoint `lg` de Tailwind (64rem). */
export const DESKTOP_QUERY = '(min-width: 64rem)';

const canMatch = () =>
	typeof window !== 'undefined' && typeof window.matchMedia === 'function';

/**
 * Indica si la media query coincide. En el servidor (y donde no existe
 * `matchMedia`, como jsdom) devuelve `false`, es decir, la versión mobile.
 */
export const useMediaQuery = (query: string) => {
	const subscribe = useCallback(
		(onChange: () => void) => {
			if (!canMatch()) return () => {};
			const media = window.matchMedia(query);
			media.addEventListener('change', onChange);
			return () => media.removeEventListener('change', onChange);
		},
		[query],
	);

	return useSyncExternalStore(
		subscribe,
		() => (canMatch() ? window.matchMedia(query).matches : false),
		() => false,
	);
};
