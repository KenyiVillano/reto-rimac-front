import clsx from 'clsx';
import Image from 'next/image';

interface HeroImageProps {
	variant: 'desktop' | 'mobile';
	className?: string;
}

const VARIANTS = {
	desktop: {
		box: 'h-[560px] w-[480px] rounded-[24px]',
		sizes: '480px',
	},
	mobile: {
		box: 'h-40 w-[136px] rounded-2xl',
		sizes: '136px',
	},
} as const;

export const HeroImage = ({ variant, className }: HeroImageProps) => {
	const { box, sizes } = VARIANTS[variant];

	return (
		<div className={clsx('relative shrink-0 overflow-hidden', box, className)}>
			<Image
				src="/images/family.jpg"
				alt="Familia sonriendo en casa"
				fill
				sizes={sizes}
				priority
				className="object-cover"
			/>
		</div>
	);
};
