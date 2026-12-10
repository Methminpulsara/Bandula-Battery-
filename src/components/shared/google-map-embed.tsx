import { Navigation } from "lucide-react";
import { businessConfig } from "@/config/business";

interface GoogleMapEmbedProps {
  className?: string;
}

export default function GoogleMapEmbed({ className = "" }: GoogleMapEmbedProps) {
  const placeId = businessConfig.google.placeId;
  const embedApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY;

  const embedSrc = embedApiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
        embedApiKey
      )}&q=place_id:${encodeURIComponent(placeId)}`
    : `https://maps.google.com/maps?q=${encodeURIComponent(
        `${businessConfig.displayName}, ${businessConfig.address.full}`
      )}&t=&z=16&ie=UTF8&iwloc=B&output=embed`;

  const directionsUrl = businessConfig.google.directionsUrl;

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="relative h-[280px] sm:h-[320px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
        <iframe
          title={`Google Map showing ${businessConfig.displayName} at ${businessConfig.address.full}`}
          src={embedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span>
          {businessConfig.address.full} ({businessConfig.address.landmark})
        </span>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-bold text-[#D87943] hover:text-[#B95F2D] transition-colors"
        >
          <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Get Directions</span>
        </a>
      </div>
    </div>
  );
}
