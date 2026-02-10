import { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { CircleNotch } from "@phosphor-icons/react/dist/ssr";

// Utility for merging tailwind classes safely
function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost";
    size?: "sm" | "md" | "lg";
    isLoading?: boolean;
    icon?: ReactNode;
    fullWidth?: boolean;
}

export function Button({
    className,
    variant = "primary",
    size = "md",
    isLoading = false,
    icon,
    fullWidth = false,
    children,
    disabled,
    ...props
}: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-teal/50 active:scale-95 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-brand-teal text-brand-midnight hover:bg-brand-teal-hover shadow-[0_0_20px_rgba(45,212,191,0.2)] hover:shadow-[0_0_25px_rgba(45,212,191,0.4)] border border-transparent",
        secondary: "bg-transparent border border-white/10 text-white hover:border-brand-teal hover:text-brand-teal hover:bg-white/5",
        ghost: "bg-transparent text-brand-slate hover:text-white hover:bg-white/5",
    };

    const sizes = {
        sm: "h-8 px-3 text-sm",
        md: "h-12 px-6 text-base",
        lg: "h-14 px-8 text-lg",
    };

    return (
        <button
            className={cn(
                baseStyles,
                variants[variant],
                sizes[size],
                fullWidth && "w-full",
                className
            )}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? (
                <CircleNotch className="w-5 h-5 animate-spin" weight="bold" />
            ) : icon ? (
                <span className="shrink-0">{icon}</span>
            ) : null}

            <span>{children}</span>
        </button>
    );
}
