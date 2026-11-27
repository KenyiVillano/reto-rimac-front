'use client';

import {
	RideSelect,
	RideSelectTextField,
	RideTextField,
} from '@rimac-seguros/ride-system-components';
import {
	type Control,
	type FieldValues,
	type Path,
	type PathValue,
	useController,
} from 'react-hook-form';

import type { DocumentType } from '@/types';

import { DOCUMENT_RULES, DOCUMENT_TYPE_OPTIONS } from '@/constants/quote';

interface FormDocumentFieldProps<T extends FieldValues> {
	control: Control<T>;
	typeName: Path<T>;
	numberName: Path<T>;
	label?: string;
}

/**
 * Campo compuesto "tipo + número de documento" usando RideSelectTextField.
 * Ajusta longitud máxima, teclado y caracteres permitidos según el tipo.
 */
export const FormDocumentField = <T extends FieldValues>({
	control,
	typeName,
	numberName,
	label = 'Documento',
}: FormDocumentFieldProps<T>) => {
	const typeField = useController({ name: typeName, control });
	const numberField = useController({ name: numberName, control });

	const documentType = typeField.field.value as DocumentType;
	const rule = DOCUMENT_RULES[documentType];
	const error =
		numberField.fieldState.error?.message ??
		typeField.fieldState.error?.message;

	return (
		<RideSelectTextField
			id={`${numberName}-field`}
			label={label}
			error={Boolean(error)}
			errorMessage={error}
			size="large"
		>
			<RideSelect
				name={typeField.field.name}
				aria-label="Tipo de documento"
				options={DOCUMENT_TYPE_OPTIONS}
				value={documentType}
				onSelect={(option: { value: string | number }) => {
					const next = option.value as DocumentType;
					typeField.field.onChange(next as PathValue<T, Path<T>>);
					const cleaned = String(numberField.field.value ?? '')
						.replace(DOCUMENT_RULES[next].disallowed, '')
						.slice(0, DOCUMENT_RULES[next].maxLength);
					numberField.field.onChange(cleaned as PathValue<T, Path<T>>);
				}}
			/>
			<RideTextField
				id={numberName}
				name={numberField.field.name}
				ref={numberField.field.ref}
				aria-label="Número de documento"
				aria-invalid={Boolean(error)}
				required
				autoComplete="off"
				inputMode={rule.inputMode}
				maxLength={rule.maxLength}
				value={numberField.field.value ?? ''}
				onBlur={numberField.field.onBlur}
				onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
					numberField.field.onChange(
						event.target.value.replace(rule.disallowed, '') as PathValue<
							T,
							Path<T>
						>,
					)
				}
			/>
		</RideSelectTextField>
	);
};
