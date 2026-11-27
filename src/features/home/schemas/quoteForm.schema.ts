import { z } from 'zod';

import { DOCUMENT_RULES, PHONE_RULE } from '@/constants/quote';

export const quoteFormSchema = z
	.object({
		documentType: z.enum(['DNI', 'CE']),
		documentNumber: z.string().trim().min(1, 'Ingresa tu número de documento'),
		phone: z
			.string()
			.trim()
			.min(1, 'Ingresa tu número de celular')
			// El formato solo se valida si el campo no está vacío (un mensaje a la vez).
			.pipe(z.string().regex(PHONE_RULE.pattern, PHONE_RULE.message)),
		acceptPrivacy: z
			.boolean()
			.refine(Boolean, 'Debes aceptar la Política de Privacidad'),
		acceptCommercial: z
			.boolean()
			.refine(
				Boolean,
				'Debes aceptar la Política de Comunicaciones Comerciales',
			),
	})
	.superRefine(({ documentType, documentNumber }, ctx) => {
		const rule = DOCUMENT_RULES[documentType];
		if (documentNumber && !rule.pattern.test(documentNumber)) {
			ctx.addIssue({
				code: z.ZodIssueCode.custom,
				path: ['documentNumber'],
				message: rule.message,
			});
		}
	});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export const QUOTE_FORM_DEFAULTS: QuoteFormValues = {
	documentType: 'DNI',
	documentNumber: '',
	phone: '',
	acceptPrivacy: false,
	acceptCommercial: false,
};
