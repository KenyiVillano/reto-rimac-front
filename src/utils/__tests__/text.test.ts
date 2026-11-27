import { slugify, splitHighlight } from '../text';

describe('splitHighlight', () => {
	it('resalta la frase encontrada', () => {
		expect(
			splitHighlight('Acceso a Vacunas en el Programa', ['Vacunas']),
		).toEqual([
			{ text: 'Acceso a ', highlighted: false },
			{ text: 'Vacunas', highlighted: true },
			{ text: ' en el Programa', highlighted: false },
		]);
	});

	it('devuelve el texto sin resaltar si no hay coincidencias', () => {
		expect(splitHighlight('Texto', ['otro'])).toEqual([
			{ text: 'Texto', highlighted: false },
		]);
	});
});

describe('slugify', () => {
	it('genera ids estables', () => {
		expect(slugify(' Plan en Casa + Chequeo ')).toBe(
			'plan-en-casa-plus-chequeo',
		);
		expect(slugify('Plan en Casa y Clínica')).toBe('plan-en-casa-y-clinica');
	});
});
