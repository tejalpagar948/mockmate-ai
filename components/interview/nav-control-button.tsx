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
        "flex-1 flex items-center justify-center gap-1.5 rounded-xl py-3 text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed";

    const variantClasses =
        variant === "end"
            ? "text-[#FF6A24] bg-[#FF5000]/10 border border-[#FF6A24]/20 hover:bg-[#FF6A24]/20"
            : "text-white/70 bg-white/5 border border-white/10 hover:bg-white/10";

    return (
        <button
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