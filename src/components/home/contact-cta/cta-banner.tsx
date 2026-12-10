import Link from "next/link";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import Container from "@/components/shared/container";
import { siteConfig } from "@/config/site";

export default function CtaBanner() {
  return (
    <section
      className="bg-[#171B20] py-14 sm:py-16 text-white border-b border-white/10 relative overflow-hidden"
      aria-label="Parts and fitment consultation banner"
    >
      {/* Background graphic */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#D87943]/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D87943] block mb-2">
              Automotive Parts &amp; Battery Services
            </span>
            <h2 className="text-2xl font-black text-white sm:text-3xl lg:text-4xl leading-tight">
              More than batteries.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Explore quality vehicle parts, filters, and accessories too. Our team can help you
              confirm exact fitment for your vehicle make and model before you purchase.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/parts"
              className="inline-flex items-center gap-2 rounded-md bg-[#D87943] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#171B20] shadow-sm hover:bg-[#e0a614] transition-colors"
            >
              <span>Explore vehicle parts</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            {siteConfig.phone ? (
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#105452] px-4 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#0B3D3B] transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
            ) : (
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#105452] px-4 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#0B3D3B] transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </Link>
            )}

            {siteConfig.whatsapp ? (
              <a
                href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#15803D] px-4 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#166534] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            ) : (
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#15803D] px-4 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#166534] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
