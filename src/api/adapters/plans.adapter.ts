import type { Plan } from '@/types';
import type { PlanDTO } from '../types';

import { slugify } from '@/utils/text';

const normalizeSpaces = (value: string) => value.replace(/\s+/g, ' ').trim();

export const toPlan = (dto: PlanDTO): Plan => {
	const name = normalizeSpaces(dto.name);
	return {
		id: slugify(name),
		name,
		price: dto.price,
		benefits: dto.description.map(normalizeSpaces),
		maxAge: dto.age,
	};
};

export const toPlans = (dtos: PlanDTO[]): Plan[] => dtos.map(toPlan);
