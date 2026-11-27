/**
 * Información visual de cada plan que NO entrega el API pero sí aparece en
 * el Figma: ícono, badge "Plan recomendado" y frases resaltadas en negrita.
 * Se indexa por el id generado en el adapter (slug del nombre).
 */
export type PlanIcon = 'home' | 'hospital';

export interface PlanMeta {
	icon: PlanIcon;
	recommended: boolean;
	highlights: string[];
}

const INCLUDES_HOME = 'Incluye todos los beneficios del Plan en Casa.';

export const PLAN_ICON_SRC: Record<PlanIcon, string> = {
	home: '/icons/ic-home.svg',
	hospital: '/icons/ic-hospital.svg',
};

const DEFAULT_META: PlanMeta = {
	icon: 'home',
	recommended: false,
	highlights: [INCLUDES_HOME],
};

const PLAN_META: Record<string, Partial<PlanMeta>> = {
	'plan-en-casa': {
		highlights: [
			'Médico general a domicilio',
			'Videoconsulta',
			'Indemnización',
		],
	},
	'plan-en-casa-y-clinica': {
		icon: 'hospital',
		recommended: true,
		highlights: [
			'Consultas en clínica',
			'Medicinas y exámenes',
			'más de 200 clínicas del país.',
		],
	},
	'plan-en-casa-plus-chequeo': {
		highlights: ['Un Chequeo preventivo general', 'Vacunas', INCLUDES_HOME],
	},
	'plan-en-casa-plus-bienestar': {
		highlights: ['Videoconsulta', 'videos y recursos', INCLUDES_HOME],
	},
	'plan-en-casa-plus-fitness': {
		highlights: ['Descuentos', 'Beneficios exclusivos', INCLUDES_HOME],
	},
};

export const getPlanMeta = (planId: string): PlanMeta => ({
	...DEFAULT_META,
	...PLAN_META[planId],
});
