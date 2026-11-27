'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface BackButtonProps {
	href: string;
	className?: string;
}

export const BackButton = ({ href, className }: BackButtonProps) => {
	const router = useRouter();

	return (
		<button
			type="button"
			onClick={() => router.push(href)}
			className={`flex items-center gap-2 rounded-sm font-bold text-blueberry text-lg leading-5 tracking-[0.4px] focus-visible:outline-2 focus-visible:outline-blueberry focus-visible:outline-offset-4 ${className ?? ''}`}
		>
			<Image
				src="/icons/back-circle.svg"
				alt=""
				width={20}
				height={20}
				className="rotate-90"
			/>
			Volver
		</button>
	);
};
