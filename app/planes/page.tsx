import type { Metadata } from 'next';

import { PlansPage } from '@/features/plans/page/PlansPage';

export const metadata: Metadata = {
	title: 'Planes y coberturas | RIMAC',
};

export default function Page() {
	return <PlansPage />;
}
