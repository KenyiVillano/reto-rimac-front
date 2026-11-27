'use client';

import { RideSkeleton } from '@rimac-seguros/ride-system-components';
import clsx from 'clsx';

const PLACEHOLDERS = ['first', 'second', 'third'];

export const PlanListSkeleton = () => (
	<output
		aria-busy="true"
		aria-label="Cargando planes"
		className="flex justify-center gap-8 px-12 md:px-0"
	>
		{PLACEHOLDERS.map((key, position) => (
			<div
				key={key}
				className={clsx(
					'w-full max-w-[320px] flex-col gap-6 rounded-card bg-white px-8 pt-10 pb-12 shadow-card md:flex md:w-[288px]',
					position === 0 ? 'flex' : 'hidden',
				)}
			>
				<RideSkeleton type="line" width="70%" />
				<RideSkeleton type="line" width="40%" />
				<RideSkeleton type="rectangle" width="100%" height={220} />
				<RideSkeleton type="rectangle" width="100%" height={48} />
			</div>
		))}
	</output>
);
