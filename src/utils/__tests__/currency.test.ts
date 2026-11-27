import { formatPrice } from '../currency';

describe('formatPrice', () => {
	it('muestra enteros sin decimales', () => {
		expect(formatPrice(39)).toBe('$39');
	});

	it('muestra decimales con 2 dígitos', () => {
		expect(formatPrice(37.05)).toBe('$37.05');
		expect(formatPrice(94.5)).toBe('$94.50');
	});
});
