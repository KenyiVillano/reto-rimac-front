'use client';

import { RideBadge } from '@rimac-seguros/ride-system-components';

import { DESKTOP_QUERY, useMediaQuery } from '@/hooks/useMediaQuery';

import { HeroImage } from './HeroImage';

export const HeroHeader = () => {
	const isDesktop = useMediaQuery(DESKTOP_QUERY);

	return (
		<div className="flex flex-col font-sonoma text-grey-100">
			<div className="flex items-center gap-3 lg:block">
				<div className="flex flex-1 flex-col items-start gap-2 lg:gap-4">
					<RideBadge
						variant="primary"
						case="new"
						type="strong"
						size={isDesktop ? 'medium' : 'small'}
						primaryText="Seguro Salud Flexible"
					/>
					<h1
						id="hero-title"
						className="max-w-[188px] font-bold text-[28px] leading-9 lg:max-w-[352px] lg:text-[32px] lg:leading-10"
					>
						Creado para ti y tu familia
					</h1>
				</div>
				<HeroImage variant="mobile" className="lg:hidden" />
			</div>

			<hr className="my-6 border-grey-30 lg:hidden" />

			<p className="font-semibold text-sm leading-5 tracking-[0.2px] lg:mt-2 lg:max-w-[352px]">
				Tú eliges cuánto pagar. Ingresa tus datos, cotiza y recibe nuestra
				asesoría. 100% online.
			</p>
		</div>
	);
};
