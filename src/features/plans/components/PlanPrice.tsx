import { formatPrice } from '@/utils/currency';

interface PlanPriceProps {
	price: number;
	finalPrice: number;
	hasDiscount: boolean;
}

export const PlanPrice = ({
	price,
	finalPrice,
	hasDiscount,
}: PlanPriceProps) => (
	<div className="flex flex-col gap-1">
		<p className="font-black text-n-600 text-xs uppercase leading-4 tracking-[0.6px]">
			Costo del plan
		</p>
		{hasDiscount && (
			<p className="text-n-600 text-sm leading-5 tracking-[-0.2px]">
				<span className="sr-only">Precio anterior: </span>
				<s>{formatPrice(price)} antes</s>
			</p>
		)}
		<p className="font-black text-xl leading-7 tracking-[-0.2px]">
			{formatPrice(finalPrice)} al mes
		</p>
	</div>
);
