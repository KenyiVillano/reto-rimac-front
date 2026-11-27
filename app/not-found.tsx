import Link from 'next/link';

import { ROUTES } from '@/constants/routes';

export default function NotFound() {
	return (
		<main className="mx-auto flex max-w-[928px] flex-col items-start gap-4 px-6 py-16">
			<h1 className="font-bold text-[28px] leading-9 md:text-[40px] md:leading-12">
				Página no encontrada
			</h1>
			<p className="text-base leading-7">
				La página que buscas no existe o fue movida.
			</p>
			<Link
				href={ROUTES.home}
				className="font-bold text-blueberry text-lg underline-offset-4 hover:underline"
			>
				Volver al inicio
			</Link>
		</main>
	);
}
