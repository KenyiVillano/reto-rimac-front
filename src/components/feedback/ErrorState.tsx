interface ErrorStateProps {
	message: string;
	onRetry?: () => void;
}

export const ErrorState = ({ message, onRetry }: ErrorStateProps) => (
	<div
		role="alert"
		className="flex flex-col items-center gap-4 rounded-card bg-white px-8 py-10 text-center shadow-card"
	>
		<p className="text-base leading-7">{message}</p>
		{onRetry && (
			<button
				type="button"
				onClick={onRetry}
				className="font-bold text-blueberry text-lg underline-offset-4 hover:underline"
			>
				Reintentar
			</button>
		)}
	</div>
);
