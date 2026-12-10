import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "red" | "navy" | "yellow" | "green" | "slate" | "outline";
  size?: "sm" | "md";
  className?: string;
}

const variantStyles = {
  red: "bg-red-50 text-[#105452] border-red-200",
  navy: "bg-blue-50 text-[#105452] border-blue-200",
  yellow: "bg-amber-50 text-amber-800 border-amber-200",
  green: "bg-emerald-50 text-emerald-700 border-emerald-200",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
  outline: "bg-transparent text-slate-600 border-slate-300",
};

const sizeStyles = {
  sm: "px-2 py-0.5 text-[11px]",
  md: "px-2.5 py-1 text-xs",
};

export default function Badge({
  children,
  variant = "navy",
  size = "sm",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded border font-semibold uppercase tracking-wider",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  );
}
