'use client';

import { Fragment } from 'react';

import clsx from 'clsx';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const STEPS = ['Planes y coberturas', 'Resumen'] as const;

interface QuoteStepperProps {
	/** Paso actual, empezando en 1. */
	currentStep: 1 | 2;
	/** Ruta a la que vuelve el botón del stepper mobile. */
	backHref: string;
}

export const QuoteStepper = ({ currentStep, backHref }: QuoteStepperProps) => {
	const router = useRouter();
	const total = STEPS.length;
	const progress = ((currentStep - 1) / (total - 1)) * 100;

	return (
		<nav aria-label="Progreso de la cotización">
			{/* Desktop */}
			<ol className="hidden items-start justify-center gap-4 bg-n-200 py-4 md:flex">
				{STEPS.map((label, index) => {
					const step = index + 1;
					const isActive = step === currentStep;
					return (
						<Fragment key={label}>
							<li
								className="flex items-center gap-4"
								aria-current={isActive ? 'step' : undefined}
							>
								<span
									className={clsx(
										'flex size-6 items-center justify-center rounded-full font-bold text-xs leading-4 tracking-[0.4px]',
										isActive
											? 'bg-blueberry text-white'
											: 'border border-n-600 text-n-600',
									)}
								>
									{step}
								</span>
								<span
									className={clsx(
										'text-base leading-6 tracking-[0.2px]',
										isActive ? 'font-bold text-n-700' : 'text-n-600',
									)}
								>
									{label}
								</span>
							</li>
							{step < total && (
								<li aria-hidden className="flex h-6 items-center">
									<span className="block w-8 border-blueberry border-t-2 border-dashed" />
								</li>
							)}
						</Fragment>
					);
				})}
			</ol>

			{/* Mobile */}
			<div className="border-n-400 border-b bg-n-100 md:hidden">
				<div className="flex items-center gap-4 px-6 py-4">
					<button
						type="button"
						onClick={() => router.push(backHref)}
						aria-label="Volver al paso anterior"
						className="shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-blueberry"
					>
						<Image
							src="/icons/back-circle-mobile.svg"
							alt=""
							width={24}
							height={24}
						/>
					</button>
					<p className="shrink-0 font-black text-[10px] text-n-700 uppercase leading-4 tracking-[0.8px]">
						Paso {currentStep} de {total}
					</p>
					<div
						role="progressbar"
						aria-valuemin={1}
						aria-valuemax={total}
						aria-valuenow={currentStep}
						aria-label={STEPS[currentStep - 1]}
						className="h-1.5 flex-1 overflow-hidden rounded-[20px] bg-n-400"
					>
						<div
							className="h-full min-w-2.5 rounded-[40px] bg-blueberry transition-[width]"
							style={{ width: `${progress}%` }}
						/>
					</div>
				</div>
			</div>
		</nav>
	);
};
