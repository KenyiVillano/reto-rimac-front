'use client';

import { useEffect } from 'react';

import { useRouter } from 'next/navigation';

import { ROUTES } from '@/constants/routes';
import { type QuoteStore, useQuoteStore } from '@/store/useQuoteStore';

import { useStoreHydrated } from './useStoreHydrated';

type Requirement = (state: QuoteStore) => boolean;

/**
 * Protege una ruta del flujo: si no se cumplen los datos requeridos
 * (por ejemplo, entrar directo a /resumen) redirige a la ruta indicada.
 */
export const useRequireQuote = (
	isAllowed: Requirement,
	redirectTo: string = ROUTES.home,
) => {
	const router = useRouter();
	const hydrated = useStoreHydrated();
	const allowed = useQuoteStore(isAllowed);

	useEffect(() => {
		if (hydrated && !allowed) router.replace(redirectTo);
	}, [hydrated, allowed, redirectTo, router]);

	return { ready: hydrated && allowed };
};
