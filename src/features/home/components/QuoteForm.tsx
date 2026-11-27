'use client';

import {
	RideButton,
	RideErrorMessage,
} from '@rimac-seguros/ride-system-components';

import type { QuoteFormValues } from '../schemas/quoteForm.schema';

import { FormCheckbox } from '@/components/form/FormCheckbox';
import { FormDocumentField } from '@/components/form/FormDocumentField';
import { FormTextField } from '@/components/form/FormTextField';
import { PHONE_RULE } from '@/constants/quote';
import { DESKTOP_QUERY, useMediaQuery } from '@/hooks/useMediaQuery';

import { useQuoteForm } from '../hooks/useQuoteForm';

const onlyDigits = (value: string) => value.replace(/\D/g, '');

/**
 * En mobile el Figma usa el checkbox `medium` (caja de 20px) con label de 14px,
 * pero RIDE lo trae en 16px.
 */
const MobileCheckboxLabel = ({ children }: { children: string }) => (
	<span className="block text-sm leading-6">{children}</span>
);

export const QuoteForm = () => {
	const { control, onSubmit, isSubmitting, submitError } = useQuoteForm();
	const isDesktop = useMediaQuery(DESKTOP_QUERY);
	const checkboxSize = isDesktop ? 'small' : 'medium';
	const checkboxLabel = (text: string) =>
		isDesktop ? text : <MobileCheckboxLabel>{text}</MobileCheckboxLabel>;

	return (
		<form
			noValidate
			onSubmit={onSubmit}
			aria-label="Cotiza tu seguro"
			className="flex w-full flex-col gap-6"
		>
			<div className="flex flex-col gap-4">
				<FormDocumentField<QuoteFormValues>
					control={control}
					typeName="documentType"
					numberName="documentNumber"
				/>
				<FormTextField<QuoteFormValues>
					control={control}
					name="phone"
					label="Celular"
					required
					type="tel"
					size="large"
					inputMode="numeric"
					autoComplete="tel-national"
					maxLength={PHONE_RULE.maxLength}
					sanitize={onlyDigits}
				/>
			</div>

			<div className="flex flex-col gap-4 lg:gap-3">
				<FormCheckbox<QuoteFormValues>
					control={control}
					name="acceptPrivacy"
					size={checkboxSize}
				>
					{checkboxLabel('Acepto la Política de Privacidad')}
				</FormCheckbox>
				<FormCheckbox<QuoteFormValues>
					control={control}
					name="acceptCommercial"
					size={checkboxSize}
				>
					{checkboxLabel('Acepto la Política Comunicaciones Comerciales')}
				</FormCheckbox>
				<a
					href="https://www.rimac.com"
					target="_blank"
					rel="noopener noreferrer"
					className="w-fit font-semibold font-sonoma text-grey-100 text-xs leading-5 tracking-[0.1px] underline"
				>
					Aplican Términos y Condiciones.
				</a>
			</div>

			<div className="flex flex-col gap-3">
				<RideButton
					type="submit"
					variant="fill"
					size="x-large"
					text="Cotiza aquí"
					loading={isSubmitting}
					className="w-full lg:w-fit"
				/>
				{submitError && <RideErrorMessage message={submitError} />}
			</div>
		</form>
	);
};
