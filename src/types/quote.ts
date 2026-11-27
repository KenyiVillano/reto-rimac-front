export type DocumentType = 'DNI' | 'CE';

export type QuoteTarget = 'me' | 'other';

export interface QuoteFormData {
	documentType: DocumentType;
	documentNumber: string;
	phone: string;
}
