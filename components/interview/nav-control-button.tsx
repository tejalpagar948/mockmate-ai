"use client";

import type { LucideIcon } from "lucide-react";

interface NavControlButtonProps {
    label: string;
    icon: LucideIcon;
    iconPosition?: "left" | "right";
    onClick: () => void;
    disabled?: boolean;
    variant?: "default" | "end";
}

export default function NavControlButton({
    label,
    icon: Icon,
    iconPosition = "left",
    onClick,
    disabled = false,
    variant = "default",
}: NavControlButtonProps) {

    const baseClasses =
        "flex-1 flex items-center justify-center gap-1.5 rounded-xl py-3 text-label-lg font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed";

    const variantClasses =
        variant === "end"
            ? "bg-charcoal text-warm-white border border-charcoal hover:bg-charcoal-elevated disabled:hover:bg-charcoal"
            : "bg-warm-card text-charcoal border border-warm-line hover:border-charcoal disabled:hover:border-warm-line";

    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className={`${baseClasses} ${variantClasses}`}
        >
            {iconPosition === "left" && <Icon size={variant === "end" ? 14 : 15} />}
            {label}
            {iconPosition === "right" && <Icon size={15} />}
        </button>
    );
}