/**
 * Formatea un precio como en el diseño: "$39" o "$37.05".
 */
export const formatPrice = (value: number): string =>
	Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;
