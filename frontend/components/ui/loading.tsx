type LoadingProps = {
	label?: string;
	fullScreen?: boolean;
};

export default function Loading({ label = "Loading...", fullScreen = false }: LoadingProps) {
	const content = (
		<div className="flex items-center gap-3 text-white/70">
			<span className="h-5 w-5 animate-spin rounded-full border-2 border-cyan-200/30 border-t-cyan-200" />
			<span className="text-sm font-medium">{label}</span>
		</div>
	);

	if (fullScreen) {
		return <div className="flex min-h-screen items-center justify-center">{content}</div>;
	}

	return content;
}
