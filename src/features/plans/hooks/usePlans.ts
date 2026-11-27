'use client';

import { useCallback, useEffect, useState } from 'react';

import type { AsyncState, Plan } from '@/types';

import { toPlans } from '@/api/adapters/plans.adapter';
import { getPlans } from '@/api/services/plans.service';

const DEFAULT_ERROR = 'No pudimos cargar los planes.';

/**
 * Obtiene los planes. Solo debe activarse cuando ya existe el usuario
 * (requisito del reto: /plans se consulta después de /user).
 */
export const usePlans = (enabled: boolean) => {
	const [state, setState] = useState<AsyncState<Plan[]>>({ status: 'idle' });

	/** Carga los planes y devuelve una función para ignorar la respuesta. */
	const load = useCallback(() => {
		let cancelled = false;
		setState({ status: 'loading' });

		getPlans()
			.then((dtos) => {
				if (!cancelled) setState({ status: 'success', data: toPlans(dtos) });
			})
			.catch((error: unknown) => {
				if (!cancelled) {
					setState({
						status: 'error',
						error: error instanceof Error ? error.message : DEFAULT_ERROR,
					});
				}
			});

		return () => {
			cancelled = true;
		};
	}, []);

	useEffect(() => (enabled ? load() : undefined), [enabled, load]);

	const retry = useCallback(() => {
		load();
	}, [load]);

	return { state, retry };
};
