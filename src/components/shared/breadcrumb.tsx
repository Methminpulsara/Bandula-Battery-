import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import type { BreadcrumbItem } from "@/types";
import { buildBreadcrumbSchema } from "@/lib/schema";

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  theme?: "light" | "dark";
}

export default function Breadcrumb({ items, theme = "dark" }: BreadcrumbProps) {
  const firstHref = items[0]?.href;
  const isSi = firstHref === "/si" || Boolean(firstHref?.startsWith("/si/"));
  const hasRoot = firstHref === "/" || firstHref === "/si";
  const rootItem: BreadcrumbItem = isSi
    ? { label: "මුල් පිටුව", href: "/si" }
    : { label: "Home", href: "/" };
  const allItems: BreadcrumbItem[] = hasRoot ? items : [rootItem, ...items];
  const schema = buildBreadcrumbSchema(allItems);
  const isDark = theme === "dark";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
          {allItems.map((item, index) => {
            const isLast = index === allItems.length - 1;

            return (
              <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
                {index > 0 && (
                  <ChevronRight
                    className={`h-3 w-3 shrink-0 ${
                      isDark ? "text-slate-400" : "text-slate-400"
                    }`}
                  />
                )}
                {isLast || !item.href ? (
                  <span
                    className={
                      isDark
                        ? "text-[#D87943] font-semibold"
                        : "text-[#105452] font-semibold"
                    }
                    aria-current="page"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 transition-colors hover:underline ${
                      isDark
                        ? "text-slate-300 hover:text-white"
                        : "text-slate-600 hover:text-[#105452]"
                    }`}
                  >
                    {index === 0 && <Home className="h-3 w-3" />}
                    <span>{item.label}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
