/** Respuesta tal cual la entrega el API de usuarios. */
export interface UserDTO {
	name: string;
	lastName: string;
	/** Formato DD-MM-YYYY */
	birthDay: string;
}

/** Plan tal cual lo entrega el API de planes. */
export interface PlanDTO {
	name: string;
	price: number;
	description: string[];
	age: number;
}

export interface PlansResponseDTO {
	list: PlanDTO[];
}
