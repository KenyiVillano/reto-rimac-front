import { Lato } from 'next/font/google';

import type { Metadata, Viewport } from 'next';

import { AppHeader } from '@/components/layout/AppHeader';

import '@rimac-seguros/ride-system-tokens/dist/css/index.css';
import '@/styles/globals.css';

const lato = Lato({
	subsets: ['latin'],
	weight: ['400', '700', '900'],
	variable: '--font-lato-next',
	display: 'swap',
});

export const metadata: Metadata = {
	title: 'Seguro Salud Flexible | RIMAC',
	description:
		'Tú eliges cuánto pagar. Ingresa tus datos, cotiza y recibe nuestra asesoría. 100% online.',
};

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	themeColor: '#f8f9ff',
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="es" className={lato.variable}>
			<body>
				<AppHeader />
				{children}
			</body>
		</html>
	);
}
