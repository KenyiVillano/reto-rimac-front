import { QUOTE_FORM_DEFAULTS, quoteFormSchema } from './quoteForm.schema';

const valid = {
	...QUOTE_FORM_DEFAULTS,
	documentNumber: '12345678',
	phone: '987654321',
	acceptPrivacy: true,
	acceptCommercial: true,
};

const errorsOf = (values: unknown) => {
	const result = quoteFormSchema.safeParse(values);
	return result.success ? {} : result.error.flatten().fieldErrors;
};

describe('quoteFormSchema', () => {
	it('acepta datos válidos', () => {
		expect(quoteFormSchema.safeParse(valid).success).toBe(true);
	});

	it('marca todos los campos como obligatorios', () => {
		const errors = errorsOf(QUOTE_FORM_DEFAULTS);
		expect(errors).toEqual(
			expect.objectContaining({
				documentNumber: ['Ingresa tu número de documento'],
				phone: ['Ingresa tu número de celular'],
				acceptPrivacy: ['Debes aceptar la Política de Privacidad'],
				acceptCommercial: [
					'Debes aceptar la Política de Comunicaciones Comerciales',
				],
			}),
		);
	});

	it('valida el DNI de 8 dígitos', () => {
		expect(errorsOf({ ...valid, documentNumber: '1234' })).toEqual({
			documentNumber: ['El DNI debe tener 8 dígitos'],
		});
	});

	it('valida el CE según su propia regla', () => {
		expect(
			quoteFormSchema.safeParse({
				...valid,
				documentType: 'CE',
				documentNumber: 'AB1234567',
			}).success,
		).toBe(true);
		expect(
			errorsOf({ ...valid, documentType: 'CE', documentNumber: '12345678' }),
		).toHaveProperty('documentNumber');
	});

	it('exige un celular peruano de 9 dígitos que empiece con 9', () => {
		expect(errorsOf({ ...valid, phone: '887654321' })).toEqual({
			phone: ['El celular debe tener 9 dígitos y empezar con 9'],
		});
	});
});
