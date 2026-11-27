import Image from 'next/image';

import type { PricedPlan, QuoteFormData, User } from '@/types';

import { formatPrice } from '@/utils/currency';

interface SummaryCardProps {
	user: User;
	form: QuoteFormData;
	plan: PricedPlan;
}

interface DetailItem {
	label: string;
	value: string;
}

const DetailGroup = ({
	title,
	items,
}: {
	title: string;
	items: DetailItem[];
}) => (
	<section className="flex flex-col gap-1">
		<h2 className="font-bold text-base leading-6 tracking-[0.2px]">{title}</h2>
		<dl className="text-sm leading-7 tracking-[0.1px] md:leading-6">
			{items.map(({ label, value }) => (
				<div key={label}>
					{label && <dt className="inline">{label}: </dt>}
					<dd className="inline">{value}</dd>
				</div>
			))}
		</dl>
	</section>
);

export const SummaryCard = ({ user, form, plan }: SummaryCardProps) => (
	<article className="flex w-full flex-col gap-4 rounded-card bg-white px-8 py-6 shadow-summary">
		<header className="flex flex-col gap-2">
			<p className="font-black text-[10px] uppercase leading-4 tracking-[0.8px]">
				Precios calculados para:
			</p>
			<p className="flex items-center gap-3 font-bold text-xl leading-7 tracking-[-0.2px]">
				<Image src="/icons/gl-family.svg" alt="" width={24} height={24} />
				{user.fullName}
			</p>
		</header>

		<hr className="border-n-400" />

		<DetailGroup
			title="Responsable de pago"
			items={[
				{ label: form.documentType, value: form.documentNumber },
				{ label: 'Celular', value: form.phone },
			]}
		/>
		<DetailGroup
			title="Plan elegido"
			items={[
				{ label: '', value: plan.name },
				{
					label: 'Costo del Plan',
					value: `${formatPrice(plan.finalPrice)} al mes`,
				},
			]}
		/>
	</article>
);
