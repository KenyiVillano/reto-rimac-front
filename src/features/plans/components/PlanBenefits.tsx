import { splitHighlight } from '@/utils/text';

interface PlanBenefitsProps {
	benefits: string[];
	highlights: string[];
}

export const PlanBenefits = ({ benefits, highlights }: PlanBenefitsProps) => (
	<ul className="flex list-disc flex-col gap-6 ps-6 text-base leading-7 tracking-[0.1px]">
		{benefits.map((benefit) => (
			<li key={benefit}>
				{splitHighlight(benefit, highlights).map((chunk) =>
					chunk.highlighted ? (
						<strong key={chunk.text} className="font-bold">
							{chunk.text}
						</strong>
					) : (
						<span key={chunk.text}>{chunk.text}</span>
					),
				)}
			</li>
		))}
	</ul>
);
