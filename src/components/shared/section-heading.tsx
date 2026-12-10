import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
  titleClassName?: string;
  children?: React.ReactNode;
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "left",
  theme = "light",
  className,
  titleClassName,
  children,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "mb-8 md:mb-10",
        align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl",
        className
      )}
    >
      {label && (
        <div
          className={cn(
            "mb-2.5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]",
            align === "center" && "justify-center",
            isDark ? "text-[#D87943]" : "text-[#105452]"
          )}
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
          <span>{label}</span>
        </div>
      )}
      <h2
        className={cn(
          "text-[clamp(1.5rem,2.6vw,2.125rem)] font-black tracking-tight leading-[1.18]",
          isDark ? "text-white" : "text-[#171B20]",
          titleClassName
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-base leading-relaxed",
            isDark ? "text-slate-300" : "text-slate-600"
          )}
        >
          {description}
        </p>
      )}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
