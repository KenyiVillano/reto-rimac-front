import type { DocumentType } from '@/types';

export const DISCOUNT_RATE = 0.05;

export const DOCUMENT_TYPE_OPTIONS: { value: DocumentType; label: string }[] = [
	{ value: 'DNI', label: 'DNI' },
	{ value: 'CE', label: 'CE' },
];

interface DocumentRule {
	pattern: RegExp;
	maxLength: number;
	message: string;
	/** Caracteres que se eliminan mientras el usuario escribe. */
	disallowed: RegExp;
	inputMode: 'numeric' | 'text';
}

export const DOCUMENT_RULES: Record<DocumentType, DocumentRule> = {
	DNI: {
		pattern: /^\d{8}$/,
		maxLength: 8,
		message: 'El DNI debe tener 8 dígitos',
		disallowed: /\D/g,
		inputMode: 'numeric',
	},
	CE: {
		pattern: /^[a-zA-Z0-9]{9,12}$/,
		maxLength: 12,
		message: 'El CE debe tener entre 9 y 12 caracteres alfanuméricos',
		disallowed: /[^a-zA-Z0-9]/g,
		inputMode: 'text',
	},
};

export const PHONE_RULE = {
	pattern: /^9\d{8}$/,
	maxLength: 9,
	message: 'El celular debe tener 9 dígitos y empezar con 9',
} as const;
