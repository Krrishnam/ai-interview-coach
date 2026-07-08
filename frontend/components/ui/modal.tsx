"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { ReactNode } from "react";

type ModalProps = {
	open: boolean;
	title?: string;
	description?: string;
	children: ReactNode;
	onClose: () => void;
};

export default function Modal({ open, title, description, children, onClose }: ModalProps) {
	useEffect(() => {
		if (!open) {
			return;
		}

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				onClose();
			}
		};

		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [open, onClose]);

	if (!open) {
		return null;
	}

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm">
			<div className="relative w-full max-w-2xl rounded-[1.75rem] border border-white/10 bg-[rgba(8,12,26,0.96)] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.5)]">
				<button
					type="button"
					onClick={onClose}
					className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-2 text-white/72 transition hover:bg-white/10 hover:text-white"
					aria-label="Close modal"
				>
					<X size={18} />
				</button>

				{title ? <h2 className="pr-10 text-2xl font-semibold text-white">{title}</h2> : null}
				{description ? <p className="mt-2 pr-10 text-sm leading-7 text-white/62">{description}</p> : null}

				<div className="mt-6">{children}</div>
			</div>
		</div>
	);
}
