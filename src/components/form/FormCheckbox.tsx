'use client';

import { RideCheckbox } from '@rimac-seguros/ride-system-components';
import {
	type Control,
	type FieldValues,
	type Path,
	useController,
} from 'react-hook-form';

import type { ReactNode } from 'react';

interface FormCheckboxProps<T extends FieldValues> {
	name: Path<T>;
	control: Control<T>;
	children: ReactNode;
	className?: string;
	size?: 'small' | 'medium';
}

export const FormCheckbox = <T extends FieldValues>({
	name,
	control,
	children,
	className,
	size = 'small',
}: FormCheckboxProps<T>) => {
	const { field, fieldState } = useController({ name, control });

	return (
		<RideCheckbox
			id={name}
			name={field.name}
			ref={field.ref}
			checked={Boolean(field.value)}
			onBlur={field.onBlur}
			onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
				field.onChange(event.target.checked)
			}
			error={Boolean(fieldState.error)}
			errorMessage={fieldState.error?.message}
			aria-invalid={Boolean(fieldState.error)}
			size={size}
			className={className}
		>
			{children}
		</RideCheckbox>
	);
};
