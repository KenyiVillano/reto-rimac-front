import { toPlan } from '../plans.adapter';
import { toUser } from '../user.adapter';

describe('toUser', () => {
	it('mapea el DTO y calcula la edad', () => {
		const user = toUser(
			{ name: 'Rocío', lastName: 'Miranda Díaz', birthDay: '02-04-1990' },
			new Date(2026, 10, 26),
		);

		expect(user).toEqual({
			firstName: 'Rocío',
			lastName: 'Miranda Díaz',
			fullName: 'Rocío Miranda Díaz',
			birthDate: '1990-04-02',
			age: 36,
		});
	});
});

describe('toPlan', () => {
	it('limpia espacios del nombre y beneficios', () => {
		const plan = toPlan({
			name: 'Plan en Casa + Chequeo ',
			price: 49,
			description: ['Videoconsulta y orientación telefónica  al 100%'],
			age: 90,
		});

		expect(plan).toEqual({
			id: 'plan-en-casa-plus-chequeo',
			name: 'Plan en Casa + Chequeo',
			price: 49,
			benefits: ['Videoconsulta y orientación telefónica al 100%'],
			maxAge: 90,
		});
	});
});
