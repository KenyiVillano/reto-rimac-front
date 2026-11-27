export interface Plan {
	id: string;
	name: string;
	price: number;
	benefits: string[];
	/** Edad máxima permitida para contratar el plan. */
	maxAge: number;
}

export interface PricedPlan extends Plan {
	finalPrice: number;
	hasDiscount: boolean;
}
