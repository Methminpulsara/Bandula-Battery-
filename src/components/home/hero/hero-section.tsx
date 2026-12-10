import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, MapPin, ShieldCheck } from "lucide-react";
import Container from "@/components/shared/container";
import { businessConfig } from "@/config/business";

export default function HeroSection() {
  return (
    <section
      className="bg-[#171B20] py-10 text-white sm:py-14 lg:py-16 border-b border-white/10"
      aria-label="Bandula Battery Moratuwa"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Clear Business Pitch & Primary CTAs */}
          <div className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-2 rounded bg-white/10 px-3 py-1 text-xs font-semibold text-[#D87943]">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {businessConfig.address.compact} ({businessConfig.address.landmark})
              </span>
            </div>

            <h1 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-black tracking-tight text-white leading-[1.14]">
              Automotive Batteries &amp; Auto Parts in Moratuwa
            </h1>

            <p className="mt-4 max-w-xl text-base text-slate-200 leading-relaxed">
              Batteries for cars, motorcycles, and hybrid vehicles—including Exide,
              Panasonic, Yuasa, Global AGM, and Amaron—alongside vehicle accessories, car covers,
              testing, charging, replacement, and key programming.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={businessConfig.contact.telHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#105452] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#0B3D3B] active:bg-[#0B3D3B] transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Shop</span>
              </a>

              <a
                href={businessConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#15803D] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#166534] transition-colors"
              >
                <span>{businessConfig.pricing.whatsappCtaLabel}</span>
              </a>

              <Link
                href="/batteries"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/15 transition-colors"
              >
                <span>View Batteries</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-4 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                Open {businessConfig.hours.shopDisplay}
              </span>
              <span>{businessConfig.hours.emergencyService}</span>
            </div>
          </div>

          {/* Right Column: Authentic Shop Battery Stock Photo */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/15 bg-[#171B20] shadow-lg">
              <Image
                src="/images/batteries/td-automotive-battery-rack.jpg"
                alt={`${businessConfig.displayName} battery rack at ${businessConfig.address.compact}`}
                fill
                priority
                sizes="(max-width: 1023px) calc(100vw - 2rem), 600px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
