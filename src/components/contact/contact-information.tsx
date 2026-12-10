import { MapPin, Phone, MessageCircle, Clock, ShieldCheck, Navigation } from "lucide-react";
import { FacebookIcon } from "@/components/shared/facebook-icon";
import { businessConfig } from "@/config/business";

export default function ContactInformation() {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#105452] block mb-1">
          Store Details
        </span>
        <h2 className="text-xl font-black text-[#105452] tracking-tight">
          {businessConfig.displayName}
        </h2>
        <p className="mt-1 text-xs text-slate-600">
          Visit our shop in Moratuwa or reach out via phone &amp; WhatsApp for battery and parts advice.
        </p>
      </div>

      <div className="space-y-4 rounded-xl bg-white p-6 shadow-sm border border-slate-200/90 text-xs sm:text-sm">
        {/* Physical Location */}
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#105452]">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <span className="font-bold text-slate-800 block">Physical Store Address</span>
            <span className="text-slate-600 block mt-0.5">{businessConfig.address.full}</span>
            <span className="text-xs font-medium text-slate-600 block mt-0.5">
              Landmark: {businessConfig.address.landmark}
            </span>
            <a
              href={businessConfig.google.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#105452] hover:underline"
            >
              <Navigation className="h-3 w-3" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Operating Hours */}
        <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-800">
            <Clock className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <span className="font-bold text-slate-800 block">Shop Opening Hours</span>
            <span className="text-slate-600 block mt-0.5">{businessConfig.hours.shopDisplay}</span>
            <span className="text-xs font-medium text-[#105452] block mt-0.5">
              {businessConfig.hours.emergencyService}
            </span>
          </div>
        </div>

        {/* Direct Telephone */}
        <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#105452]">
            <Phone className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <span className="font-bold text-slate-800 block">Telephone Enquiries</span>
            <a
              href={businessConfig.contact.telHref}
              className="font-semibold text-[#105452] hover:underline mt-0.5 block"
            >
              {businessConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>

        {/* WhatsApp Direct */}
        <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#15803D]">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <span className="font-bold text-slate-800 block">WhatsApp Chat</span>
            <a
              href={businessConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#15803D] hover:underline mt-0.5 block"
            >
              Chat on {businessConfig.contact.whatsappDisplay}
            </a>
          </div>
        </div>

        {/* Facebook Page */}
        <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1877F2]">
            <FacebookIcon className="h-4 w-4" />
          </div>
          <div>
            <span className="font-bold text-slate-800 block">Official Facebook Page</span>
            <a
              href={businessConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Bandula Battery on Facebook"
              className="font-semibold text-[#105452] hover:underline mt-0.5 block"
            >
              {businessConfig.facebookPageName}
            </a>
          </div>
        </div>
      </div>

      {/* Services Box */}
      <div className="rounded-xl bg-[#171B20] p-5 text-white border border-white/10 text-xs">
        <div className="flex items-center gap-2 text-[#D87943] font-bold uppercase tracking-wider mb-2">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>Our Services</span>
        </div>
        <ul className="space-y-1 text-slate-200 leading-relaxed">
          {businessConfig.services.map((service) => (
            <li key={service}>&bull; {service}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
