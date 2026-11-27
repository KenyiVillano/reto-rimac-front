import type { User } from '@/types';
import type { UserDTO } from '../types';

import { calculateAge, parseBirthDay } from '@/utils/date';

export const toUser = (dto: UserDTO, today = new Date()): User => {
	const firstName = dto.name.trim();
	const lastName = dto.lastName.trim();
	const birthDate = parseBirthDay(dto.birthDay);

	return {
		firstName,
		lastName,
		fullName: `${firstName} ${lastName}`,
		birthDate,
		age: calculateAge(birthDate, today),
	};
};
