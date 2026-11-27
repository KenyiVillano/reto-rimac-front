'use client';

import { useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';

import { toUser } from '@/api/adapters/user.adapter';
import { getUser } from '@/api/services/user.service';
import { ROUTES } from '@/constants/routes';
import { useQuoteStore } from '@/store/useQuoteStore';

import {
	QUOTE_FORM_DEFAULTS,
	type QuoteFormValues,
	quoteFormSchema,
} from '../schemas/quoteForm.schema';

const DEFAULT_ERROR =
	'No pudimos obtener tus datos. Por favor, inténtalo nuevamente.';

export const useQuoteForm = () => {
	const router = useRouter();
	const startQuote = useQuoteStore((state) => state.startQuote);
	const [submitError, setSubmitError] = useState<string | null>(null);

	const form = useForm<QuoteFormValues>({
		resolver: zodResolver(quoteFormSchema),
		defaultValues: QUOTE_FORM_DEFAULTS,
		mode: 'onTouched',
	});

	const onSubmit = form.handleSubmit(
		async ({ documentType, documentNumber, phone }) => {
			setSubmitError(null);
			try {
				const user = toUser(await getUser());
				startQuote({ documentType, documentNumber, phone }, user);
				router.push(ROUTES.plans);
			} catch (error) {
				setSubmitError(error instanceof Error ? error.message : DEFAULT_ERROR);
			}
		},
	);

	return {
		control: form.control,
		onSubmit,
		isSubmitting: form.formState.isSubmitting,
		submitError,
	};
};
