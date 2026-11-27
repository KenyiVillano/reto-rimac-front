import type { UserDTO } from '../types';

import { ENDPOINTS } from '../endpoints';
import { http } from '../http';

export const getUser = async (): Promise<UserDTO> => {
	const { data } = await http.get<UserDTO>(ENDPOINTS.user);
	return data;
};
