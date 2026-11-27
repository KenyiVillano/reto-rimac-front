import { calculateAge, parseBirthDay } from '../date';

describe('parseBirthDay', () => {
	it('convierte DD-MM-YYYY a ISO', () => {
		expect(parseBirthDay('02-04-1990')).toBe('1990-04-02');
	});

	it('lanza error con un formato inválido', () => {
		expect(() => parseBirthDay('1990')).toThrow('Fecha inválida');
	});
});

describe('calculateAge', () => {
	const today = new Date(2026, 10, 26);

	it('calcula la edad cuando ya cumplió años en el año', () => {
		expect(calculateAge('1990-04-02', today)).toBe(36);
	});

	it('resta un año si aún no cumple años', () => {
		expect(calculateAge('1990-12-15', today)).toBe(35);
	});

	it('considera el día exacto dentro del mismo mes', () => {
		expect(calculateAge('1990-11-27', today)).toBe(35);
		expect(calculateAge('1990-11-26', today)).toBe(36);
	});
});
