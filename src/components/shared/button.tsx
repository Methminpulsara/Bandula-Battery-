import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

export type ButtonVariant =
  | "primary"
  | "navy"
  | "outline"
  | "outline-navy"
  | "whatsapp"
  | "yellow"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  fullWidth?: boolean;
}

interface ButtonAsButton extends ButtonBaseProps {
  as?: "button";
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
}

interface ButtonAsLink extends ButtonBaseProps {
  as: "link";
  href: string;
  type?: never;
  onClick?: never;
  disabled?: never;
}

interface ButtonAsAnchor extends ButtonBaseProps {
  as: "a";
  href: string;
  target?: string;
  rel?: string;
  type?: never;
  onClick?: never;
  disabled?: never;
}

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#105452] text-white hover:bg-[#0B3D3B] active:bg-[#0B3D3B] shadow-sm shadow-red-950/20 focus-visible:ring-[#105452]",
  navy:
    "bg-[#105452] text-white hover:bg-[#171B20] active:bg-[#171B20] shadow-sm focus-visible:ring-[#105452]",
  outline:
    "border border-white/40 text-white hover:bg-white/10 active:bg-white/20 focus-visible:ring-white",
  "outline-navy":
    "border border-[#105452]/30 text-[#105452] hover:bg-[#105452]/5 active:bg-[#105452]/10 focus-visible:ring-[#105452]",
  whatsapp:
    "bg-[#15803D] text-white hover:bg-[#166534] active:bg-[#14532D] shadow-sm shadow-emerald-950/20 focus-visible:ring-[#15803D]",
  yellow:
    "bg-[#D87943] text-[#171B20] hover:bg-[#e0a614] active:bg-[#cb950f] font-semibold shadow-sm focus-visible:ring-[#D87943]",
  ghost:
    "text-[#105452] hover:bg-slate-100 active:bg-slate-200 focus-visible:ring-[#105452]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-[40px] px-4 py-2 text-xs font-bold tracking-wide",
  md: "min-h-[44px] px-5 py-2.5 text-sm font-bold tracking-wide",
  lg: "min-h-[48px] px-6 py-3 text-base font-bold tracking-wide",
};

export default function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    fullWidth = false,
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-150 select-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    className
  );

  if (props.as === "link") {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  if (props.as === "a") {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      className={cn(classes, props.disabled && "opacity-50 cursor-not-allowed")}
    >
      {children}
    </button>
  );
}
