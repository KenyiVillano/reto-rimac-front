import nextJest from 'next/jest.js';

import type { Config } from 'jest';

const createJestConfig = nextJest({ dir: './' });

const config: Config = {
	testEnvironment: 'jsdom',
	setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
	moduleNameMapper: {
		'^@rimac-seguros/ride-system-components$':
			'<rootDir>/__mocks__/ride-system-components.tsx',
		'^@/(.*)$': '<rootDir>/src/$1',
	},
	collectCoverageFrom: [
		'src/**/*.{ts,tsx}',
		'!src/**/*.d.ts',
		'!src/**/index.ts',
		'!src/types/**',
		'!src/api/types.ts',
	],
	coverageProvider: 'v8',
};

export default createJestConfig(config);
