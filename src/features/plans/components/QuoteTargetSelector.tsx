'use client';

import clsx from 'clsx';
import Image from 'next/image';

import type { QuoteTarget } from '@/types';

import { QUOTE_TARGET_OPTIONS } from '../constants/quoteTargets';

interface QuoteTargetSelectorProps {
	value: QuoteTarget | null;
	onChange: (value: QuoteTarget) => void;
}

export const QuoteTargetSelector = ({
	value,
	onChange,
}: QuoteTargetSelectorProps) => (
	<fieldset className="grid gap-6 md:mx-auto md:w-[544px] md:grid-cols-2 md:gap-8">
		<legend className="sr-only">¿Para quién deseas cotizar?</legend>

		{QUOTE_TARGET_OPTIONS.map((option) => {
			const checked = value === option.value;
			return (
				<label
					key={option.value}
					className={clsx(
						'relative flex cursor-pointer flex-col rounded-card border-3 bg-white px-6 pt-4 pb-10 transition-[border-color,box-shadow] md:h-[212px]',
						'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blueberry has-[:focus-visible]:outline-offset-2',
						checked
							? 'border-grey-100 shadow-option'
							: 'border-transparent shadow-option hover:border-n-400',
					)}
				>
					<input
						type="radio"
						name="quote-target"
						value={option.value}
						checked={checked}
						onChange={() => onChange(option.value)}
						className="sr-only"
					/>
					<Image
						src={
							checked ? '/icons/radio-checked.svg' : '/icons/radio-default.svg'
						}
						alt=""
						width={24}
						height={24}
						className="self-end"
					/>
					<span className="flex items-center gap-2 md:flex-col md:items-start">
						<Image
							src={option.icon}
							alt=""
							width={48}
							height={48}
							className="size-8 md:size-12"
						/>
						<span className="font-black text-xl leading-7 tracking-[-0.2px]">
							{option.title}
						</span>
					</span>
					<span className="mt-2 text-xs leading-5 tracking-[0.2px]">
						{option.description}
					</span>
				</label>
			);
		})}
	</fieldset>
);
