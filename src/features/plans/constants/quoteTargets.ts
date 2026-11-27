import type { QuoteTarget } from '@/types';

export interface QuoteTargetOption {
	value: QuoteTarget;
	title: string;
	description: string;
	icon: string;
}

export const QUOTE_TARGET_OPTIONS: QuoteTargetOption[] = [
	{
		value: 'me',
		title: 'Para mí',
		description:
			'Cotiza tu seguro de salud y agrega familiares si así lo deseas.',
		icon: '/icons/ic-protection.svg',
	},
	{
		value: 'other',
		title: 'Para alguien más',
		description:
			'Realiza una cotización para uno de tus familiares o cualquier persona.',
		icon: '/icons/ic-add-user.svg',
	},
];
