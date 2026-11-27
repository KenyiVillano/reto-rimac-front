'use client';

import { useEffect, useState } from 'react';

import { useQuoteStore } from '@/store/useQuoteStore';

/**
 * Indica si el store persistido (sessionStorage) ya se rehidrató.
 * Evita redirecciones falsas y desajustes de hidratación entre servidor y cliente.
 */
export const useStoreHydrated = () => {
	const [hydrated, setHydrated] = useState(false);

	useEffect(() => {
		const unsubscribe = useQuoteStore.persist.onFinishHydration(() =>
			setHydrated(true),
		);
		setHydrated(useQuoteStore.persist.hasHydrated());
		return unsubscribe;
	}, []);

	return hydrated;
};
