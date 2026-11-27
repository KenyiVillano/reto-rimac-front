import Image from 'next/image';
import Link from 'next/link';

import { CONTACT_PHONE } from '@/constants/contact';
import { ROUTES } from '@/constants/routes';

export const AppHeader = () => (
	<header className="font-sonoma">
		<div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 py-3 lg:px-[120px] lg:py-0.5">
			<Link href={ROUTES.home} aria-label="RIMAC Seguros, ir al inicio">
				<Image
					src="/icons/logo-rimac.svg"
					alt="RIMAC Seguros"
					width={73}
					height={36}
					priority
					className="h-8 w-auto lg:h-9"
				/>
			</Link>

			<div className="flex items-center gap-4 lg:py-5">
				<span className="hidden font-semibold text-grey-100 text-xs leading-4 tracking-[0.2px] lg:inline">
					¡Compra por este medio!
				</span>
				<a
					href={CONTACT_PHONE.href}
					className="flex items-center gap-2 py-0.5 font-bold text-base text-grey-100 leading-5 tracking-[0.4px] lg:text-lg"
				>
					<Image src="/icons/telephone.svg" alt="" width={20} height={20} />
					<span>{CONTACT_PHONE.label}</span>
				</a>
			</div>
		</div>
	</header>
);
