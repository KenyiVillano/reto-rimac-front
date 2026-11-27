import type { PlanDTO, PlansResponseDTO } from '../types';

import { ENDPOINTS } from '../endpoints';
import { http } from '../http';

export const getPlans = async (): Promise<PlanDTO[]> => {
	const { data } = await http.get<PlansResponseDTO>(ENDPOINTS.plans);
	return data.list;
};
