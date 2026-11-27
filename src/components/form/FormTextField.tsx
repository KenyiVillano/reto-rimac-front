'use client';

import { RideTextField } from '@rimac-seguros/ride-system-components';
import {
	type Control,
	type FieldValues,
	type Path,
	useController,
} from 'react-hook-form';

import type { HTMLAttributes } from 'react';

interface FormTextFieldProps<T extends FieldValues> {
	name: Path<T>;
	control: Control<T>;
	label: string;
	type?: 'text' | 'tel' | 'email' | 'number';
	size?: 'small' | 'medium' | 'large';
	inputMode?: HTMLAttributes<HTMLInputElement>['inputMode'];
	autoComplete?: string;
	maxLength?: number;
	placeholder?: string;
	helperText?: string;
	disabled?: boolean;
	/** Ride muestra "(opcional)" en el label si el campo no es requerido. */
	required?: boolean;
	/** Transforma el valor mientras se escribe (p. ej. solo dígitos). */
	sanitize?: (value: string) => string;
}

export const FormTextField = <T extends FieldValues>({
	name,
	control,
	sanitize,
	...props
}: FormTextFieldProps<T>) => {
	const { field, fieldState } = useController({ name, control });

	return (
		<RideTextField
			{...props}
			id={name}
			name={field.name}
			ref={field.ref}
			value={field.value ?? ''}
			onBlur={field.onBlur}
			onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
				const raw = event.target.value;
				field.onChange(sanitize ? sanitize(raw) : raw);
			}}
			error={Boolean(fieldState.error)}
			errorMessage={fieldState.error?.message}
			aria-invalid={Boolean(fieldState.error)}
		/>
	);
};
