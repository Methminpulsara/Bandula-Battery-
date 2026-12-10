import { MapPin, Clock, Phone, MessageCircle, Navigation } from "lucide-react";
import Container from "@/components/shared/container";
import GoogleMapEmbed from "@/components/shared/google-map-embed";
import { FacebookIcon } from "@/components/shared/facebook-icon";
import { businessConfig } from "@/config/business";

export default function ShopLocationSection() {
  const directionsUrl = businessConfig.google.directionsUrl;

  return (
    <section
      id="visit-shop"
      className="scroll-mt-20 sm:scroll-mt-28 bg-[#F4F1EA] py-12 sm:py-16 border-b border-slate-200"
      aria-label="Shop location and contact"
    >
      <Container>
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Address, Hours & Direct Actions */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#105452] mb-1">
                  Visit Our Shop
                </p>
                <h2 className="text-2xl font-black tracking-tight text-[#171B20] sm:text-3xl">
                  {businessConfig.displayName}
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#105452]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-bold text-[#171B20] block">Shop Address</span>
                    <span className="text-slate-600 block mt-0.5">{businessConfig.address.full}</span>
                    <span className="text-xs font-medium text-slate-600 block mt-0.5">
                      {businessConfig.address.landmark}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-800">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-bold text-[#171B20] block">Shop Opening Hours</span>
                    <span className="text-slate-600 block mt-0.5">
                      {businessConfig.hours.shopDisplay}
                    </span>
                    <span className="text-xs font-medium text-[#105452] block mt-0.5">
                      {businessConfig.hours.emergencyService}
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Contact Actions */}
              <div className="space-y-2.5 pt-2">
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={businessConfig.contact.telHref}
                    className="inline-flex flex-1 min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#105452] px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#0B3D3B] transition-colors"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Shop</span>
                  </a>

                  <a
                    href={businessConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#15803D] px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#166534] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full min-h-[42px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#171B20] hover:bg-slate-50 transition-colors"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Get Directions on Google Maps</span>
                </a>

                <a
                  href={businessConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Bandula Battery on Facebook"
                  className="inline-flex w-full min-h-[42px] items-center justify-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-[#171B20] hover:bg-slate-100 transition-colors"
                >
                  <FacebookIcon className="h-3.5 w-3.5 text-[#1877F2]" />
                  <span>{businessConfig.facebookPageName}</span>
                </a>
              </div>
            </div>

            {/* Right: Live Google Map Embed */}
            <div className="lg:col-span-7">
              <GoogleMapEmbed />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
