import type { Metadata } from 'next';

import { SummaryPage } from '@/features/summary/page/SummaryPage';

export const metadata: Metadata = {
	title: 'Resumen del seguro | RIMAC',
};

export default function Page() {
	return <SummaryPage />;
}
