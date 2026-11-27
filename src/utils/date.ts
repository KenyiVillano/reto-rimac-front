/**
 * Convierte una fecha "DD-MM-YYYY" (formato del API) a ISO "YYYY-MM-DD".
 */
export const parseBirthDay = (value: string): string => {
	const [day, month, year] = value.split('-');
	if (!day || !month || !year) {
		throw new Error(`Fecha inválida: ${value}`);
	}
	return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
};

/**
 * Calcula la edad cumplida a partir de una fecha ISO.
 */
export const calculateAge = (isoBirthDate: string, today = new Date()) => {
	const [year, month, day] = isoBirthDate.split('-').map(Number);
	let age = today.getFullYear() - year;
	const monthDiff = today.getMonth() + 1 - month;
	if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) {
		age--;
	}
	return age;
};
