import axios, { type AxiosError } from 'axios';

const DEFAULT_API_URL = 'https://rimac-front-end-challenge.netlify.app';

export class ApiError extends Error {
	constructor(
		message: string,
		readonly status?: number,
	) {
		super(message);
		this.name = 'ApiError';
	}
}

export const http = axios.create({
	baseURL: process.env.NEXT_PUBLIC_API_URL ?? DEFAULT_API_URL,
	timeout: 10_000,
	headers: { Accept: 'application/json' },
});

http.interceptors.response.use(
	(response) => response,
	(error: AxiosError) =>
		Promise.reject(
			new ApiError(
				'No pudimos conectarnos con el servicio. Inténtalo nuevamente.',
				error.response?.status,
			),
		),
);
