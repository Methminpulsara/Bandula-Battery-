import Link from "next/link";
import { Home, Search } from "lucide-react";
import Container from "@/components/shared/container";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#F4F1EA] py-16">
      <Container>
        <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 shadow-sm border border-slate-200/90 text-center md:p-12">
          <span className="inline-block rounded bg-red-50 px-2.5 py-0.5 text-xs font-black tracking-widest text-[#105452] border border-red-100 mb-3">
            Error 404
          </span>

          <h1 className="text-3xl font-black text-[#105452] tracking-tight sm:text-4xl">
            Page Not Found
          </h1>

          <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
            The page or product category you are looking for may have been moved, renamed, or is
            temporarily unavailable.
          </p>

          <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#105452] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#171B20] transition-colors"
            >
              <Home className="h-4 w-4" />
              <span>Return Home</span>
            </Link>

            <Link
              href="/#battery-finder"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#105452] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0B3D3B] transition-colors"
            >
              <Search className="h-4 w-4" />
              <span>Battery Finder</span>
            </Link>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-4 text-xs text-slate-500">
            Need urgent assistance?{" "}
            <Link href="/contact" className="font-bold text-[#105452] hover:underline">
              Contact our Moratuwa store team
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
