/**
 * Mock central de @rimac-seguros/ride-system-components para Jest.
 * Renderiza HTML nativo y accesible para poder testear con
 * getByRole / getByLabelText sin depender de los estilos de la librería.
 */
import {
	type ChangeEvent,
	Children,
	cloneElement,
	forwardRef,
	isValidElement,
	type ReactNode,
} from 'react';

type FieldExtras = {
	label?: string;
	error?: boolean;
	errorMessage?: string;
	children?: ReactNode;
};

export const RideButton = ({
	text,
	children,
	loading,
	disabled,
	fullWidth: _fullWidth,
	variant: _variant,
	size: _size,
	glyph: _glyph,
	...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
	text?: string;
	loading?: boolean;
	fullWidth?: boolean;
	variant?: string;
	size?: string;
	glyph?: ReactNode;
}) => (
	<button {...props} disabled={disabled || loading} aria-busy={loading}>
		{text ?? children}
	</button>
);

export const RideTextField = forwardRef<
	HTMLInputElement,
	React.InputHTMLAttributes<HTMLInputElement> & FieldExtras
>(({ label, error, errorMessage, size: _size, ...props }, ref) => (
	<div>
		{label && <label htmlFor={props.id}>{label}</label>}
		<input ref={ref} {...props} />
		{error && errorMessage && <p role="alert">{errorMessage}</p>}
	</div>
));
RideTextField.displayName = 'RideTextField';

export const RideSelect = ({
	options,
	value,
	onSelect,
	name,
	...props
}: {
	options: { value: string | number; label: string }[];
	value?: string | number;
	onSelect?: (option: { value: string | number; label: string }) => void;
	name?: string;
	'aria-label'?: string;
}) => (
	<select
		name={name}
		aria-label={props['aria-label']}
		value={value}
		onChange={(event: ChangeEvent<HTMLSelectElement>) => {
			const option = options.find(
				(o) => String(o.value) === event.target.value,
			);
			if (option) onSelect?.(option);
		}}
	>
		{options.map((option) => (
			<option key={option.value} value={option.value}>
				{option.label}
			</option>
		))}
	</select>
);

export const RideSelectTextField = ({
	label,
	error,
	errorMessage,
	children,
}: FieldExtras & { id?: string; size?: string }) => (
	<fieldset>
		{label && <legend>{label}</legend>}
		{Children.map(children, (child) =>
			isValidElement(child) ? cloneElement(child) : child,
		)}
		{error && errorMessage && <p role="alert">{errorMessage}</p>}
	</fieldset>
);

export const RideCheckbox = forwardRef<
	HTMLInputElement,
	React.InputHTMLAttributes<HTMLInputElement> & FieldExtras
>(({ children, error, errorMessage, className: _className, ...props }, ref) => (
	<div>
		<label>
			<input ref={ref} type="checkbox" {...props} />
			{children}
		</label>
		{error && errorMessage && <p role="alert">{errorMessage}</p>}
	</div>
));
RideCheckbox.displayName = 'RideCheckbox';

export const RideBadge = ({ primaryText }: { primaryText?: string }) => (
	<span>{primaryText}</span>
);

export const RideSkeleton = () => <div data-testid="ride-skeleton" />;

export const RideErrorMessage = ({ message }: { message?: string }) => (
	<p role="alert">{message}</p>
);

export const RideLink = ({
	text,
	...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { text?: string }) => (
	<a {...props}>{text}</a>
);
