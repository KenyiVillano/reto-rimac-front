import type { Plan, PricedPlan, QuoteTarget } from '@/types';

import { DISCOUNT_RATE } from '@/constants/quote';

const roundCurrency = (value: number) => Math.round(value * 100) / 100;

/** Muestra solo los planes cuya edad máxima es mayor o igual a la del usuario. */
export const filterPlansByAge = (plans: Plan[], age: number): Plan[] =>
	plans.filter((plan) => age <= plan.maxAge);

/** "Para alguien más" aplica un 5% de descuento sobre el costo del plan. */
export const applyDiscount = (price: number, target: QuoteTarget): number =>
	target === 'other' ? roundCurrency(price * (1 - DISCOUNT_RATE)) : price;

export const toPricedPlan = (plan: Plan, target: QuoteTarget): PricedPlan => {
	const finalPrice = applyDiscount(plan.price, target);
	return { ...plan, finalPrice, hasDiscount: finalPrice < plan.price };
};

export const getVisiblePlans = (
	plans: Plan[],
	age: number,
	target: QuoteTarget,
): PricedPlan[] =>
	filterPlansByAge(plans, age).map((plan) => toPricedPlan(plan, target));
