export interface TextChunk {
	text: string;
	highlighted: boolean;
}

/**
 * Divide un texto en fragmentos marcando la primera frase encontrada
 * (sin distinguir mayúsculas) para resaltarla en negrita.
 */
export const splitHighlight = (
	text: string,
	phrases: string[],
): TextChunk[] => {
	const lower = text.toLowerCase();
	const phrase = phrases.find((p) => p && lower.includes(p.toLowerCase()));
	if (!phrase) return [{ text, highlighted: false }];

	const start = lower.indexOf(phrase.toLowerCase());
	const end = start + phrase.length;
	return [
		{ text: text.slice(0, start), highlighted: false },
		{ text: text.slice(start, end), highlighted: true },
		{ text: text.slice(end), highlighted: false },
	].filter((chunk) => chunk.text.length > 0);
};

const DIACRITICS = /[̀-ͯ]/g;

export const slugify = (value: string): string =>
	value
		.trim()
		.toLowerCase()
		.normalize('NFD')
		.replace(DIACRITICS, '')
		.replace(/\+/g, ' plus ')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)/g, '');
