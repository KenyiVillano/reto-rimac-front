import { HeroHeader } from '../components/HeroHeader';
import { HeroImage } from '../components/HeroImage';
import { QuoteForm } from '../components/QuoteForm';

export const HomePage = () => (
	<main className="mx-auto max-w-[1360px] px-6 pb-16 lg:flex lg:items-start lg:gap-16 lg:px-[120px] lg:pt-8 lg:pb-12 xl:gap-32">
		<HeroImage variant="desktop" className="hidden lg:block" />

		<section
			aria-labelledby="hero-title"
			className="flex flex-col gap-6 lg:w-[351px] lg:pb-8"
		>
			<HeroHeader />
			<QuoteForm />
		</section>
	</main>
);
