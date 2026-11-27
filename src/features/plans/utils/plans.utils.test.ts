import type { Plan } from '@/types';

import {
	applyDiscount,
	filterPlansByAge,
	getVisiblePlans,
} from './plans.utils';

const plan = (name: string, price: number, maxAge: number): Plan => ({
	id: name,
	name,
	price,
	maxAge,
	benefits: [],
});

const plans = [
	plan('casa', 39, 60),
	plan('clinica', 99, 70),
	plan('bienestar', 70, 25),
	plan('chequeo', 49, 90),
	plan('fitness', 45, 30),
];

describe('filterPlansByAge', () => {
	it('muestra los planes cuya edad máxima es >= a la del usuario', () => {
		expect(filterPlansByAge(plans, 36).map((p) => p.id)).toEqual([
			'casa',
			'clinica',
			'chequeo',
		]);
	});

	it('incluye el plan cuando la edad es exactamente el límite', () => {
		expect(filterPlansByAge(plans, 25).map((p) => p.id)).toContain('bienestar');
	});

	it('oculta planes con edad menor (ejemplo del Figma: 25 vs 23)', () => {
		expect(filterPlansByAge([plan('x', 10, 23)], 25)).toEqual([]);
	});
});

describe('applyDiscount', () => {
	it('no aplica descuento para mí', () => {
		expect(applyDiscount(99, 'me')).toBe(99);
	});

	it('aplica 5% para alguien más', () => {
		expect(applyDiscount(39, 'other')).toBe(37.05);
		expect(applyDiscount(99, 'other')).toBe(94.05);
		expect(applyDiscount(49, 'other')).toBe(46.55);
	});
});

describe('getVisiblePlans', () => {
	it('filtra y calcula el precio final', () => {
		const [first] = getVisiblePlans(plans, 36, 'other');
		expect(first).toMatchObject({
			id: 'casa',
			price: 39,
			finalPrice: 37.05,
			hasDiscount: true,
		});
	});
});
