import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Check,
  ShieldCheck,
  AlertTriangle,
  HelpCircle,
  ArrowRight,
  Clock,
} from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import SectionHeading from "@/components/shared/section-heading";
import { businessConfig } from "@/config/business";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Car Battery Delivery & Installation at Home | Bandula Battery",
  description:
    "Need a replacement car battery? Contact Bandula Battery to arrange battery delivery and installation at your home or location. We help identify a suitable replacement based on your vehicle and battery requirements.",
  path: "/home-battery-delivery-installation",
  siPath: "/si/home-battery-delivery-installation",
  enPath: "/home-battery-delivery-installation",
  keywords: [
    "car battery delivery Moratuwa",
    "battery delivery Sri Lanka",
    "car battery installation at home Sri Lanka",
    "mobile car battery replacement Moratuwa",
    "car battery replacement near me",
    "emergency roadside battery assistance Sri Lanka",
    "car battery service Colombo",
  ],
});

const howItWorksSteps = [
  {
    step: "01",
    title: "Contact Bandula Battery",
    description:
      "Call 011-2641053 or message us on WhatsApp to request home or on-location car battery delivery and installation.",
  },
  {
    step: "02",
    title: "Share Vehicle & Battery Details",
    description:
      "Send your vehicle make, model, year, location, and a photo of your current battery label if available.",
  },
  {
    step: "03",
    title: "Confirm Battery, Price & Availability",
    description:
      "Our team confirms a suitable replacement battery option, current price, and delivery/installation availability for your location.",
  },
  {
    step: "04",
    title: "Delivery & Installation at Your Location",
    description:
      "Once confirmed, we arrange delivery and installation at your home or vehicle location.",
  },
];

const customerChecklist = [
  "Vehicle make (e.g., Toyota, Suzuki, Honda, Nissan)",
  "Vehicle model",
  "Manufacturing year",
  "Current battery brand",
  "Battery model or size, if available (e.g., 40B19L, 60B24L, LN2)",
  "Your location",
  "A clear photo of the existing battery label, if possible",
];

const compatibilityFactors = [
  "Battery physical dimensions (length, width, height) to fit the vehicle tray",
  "Terminal position and polarity (Left vs. Right positive post)",
  "Voltage (12V)",
  "Amp-hour (Ah) rating",
  "Cold Cranking Amps (CCA) where applicable",
  "Vehicle manufacturer requirements",
  "Start-stop, AGM, or EFB requirements where applicable",
];

const faqs = [
  {
    q: "Can I get a car battery delivered to my home?",
    a: "Yes. You can contact Bandula Battery by phone (011-2641053) or WhatsApp to request car battery delivery to your home or vehicle location, subject to stock and location availability.",
  },
  {
    q: "Can you install the replacement battery at my location?",
    a: "Yes. We can arrange battery delivery and installation at your location once we confirm the right battery specification and availability for your area.",
  },
  {
    q: "What vehicle details should I send before ordering?",
    a: "Please share your vehicle make, model, manufacturing year, current battery brand and model/size (if visible), your location, and a photo of the existing battery label if possible.",
  },
  {
    q: "Can I request emergency battery assistance?",
    a: "Yes. Alongside scheduled home battery delivery and installation, Bandula Battery offers separate 24/7 emergency roadside battery assistance. Call 011-2641053 for urgent help.",
  },
  {
    q: "How can I check whether the battery fits my car?",
    a: "Send us your vehicle details or a photo of your current battery via WhatsApp, or use our Battery Finder. We check dimensions, terminal polarity, voltage, Ah rating, and AGM/EFB requirements before confirming a match.",
  },
  {
    q: "How do I confirm the price and availability?",
    a: "Contact us on WhatsApp or call 011-2641053. Prices may vary depending on the vehicle and battery model.",
  },
  {
    q: "Do you support hybrid vehicle 12V batteries?",
    a: "Yes, we supply 12V auxiliary batteries for compatible hybrid vehicles (such as JIS S42B20R specifications). Please note this service covers 12V batteries only and does not cover high-voltage hybrid traction battery installation.",
  },
];

export default function HomeBatteryDeliveryPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Car Battery Delivery & Installation at Home",
    description:
      "Car battery delivery and installation at your home or location arranged through Bandula Battery Sales & Service in Moratuwa, Sri Lanka.",
    provider: {
      "@id": `${siteConfig.url}/#store`,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Colombo & Moratuwa",
    },
    serviceType: "Car Battery Delivery and Installation",
  };

  const faqSchema = buildFaqSchema(faqs);

  const whatsappServiceUrl = `${businessConfig.contact.whatsappHref}?text=${encodeURIComponent(
    "Hello Bandula Battery, I would like to arrange car battery delivery and installation at my location."
  )}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <PageHero
        eyebrow="Mobile Battery Service"
        title="Car Battery Delivery &amp; Installation at Your Location"
        description="Need a replacement car battery? Contact Bandula Battery to arrange battery delivery and installation at your home or location. We help identify a suitable replacement based on your vehicle and battery requirements."
        breadcrumbs={[
          {
            label: "Home Battery Service",
            href: "/home-battery-delivery-installation",
          },
        ]}
        highlights={[
          { label: "Phone", value: businessConfig.contact.phoneDisplay },
          { label: "Shop Hours", value: businessConfig.hours.shopCompact },
          { label: "Emergency", value: "24/7 Roadside Assistance" },
          { label: "Location", value: businessConfig.address.compact },
        ]}
      />

      {/* A. Hero Action Strip with Photo */}
      <section className="bg-white py-10 sm:py-12 border-b border-slate-200">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl font-black text-[#171B20] tracking-tight sm:text-3xl">
                Replace Your Car Battery Without Visiting the Shop
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                If your car battery has failed at home or at work, you do not have to drive to
                our Moratuwa store. Share your vehicle and battery details with our team, confirm
                a compatible replacement and price, and arrange delivery and installation at your
                location.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={businessConfig.contact.telHref}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#105452] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#0B3D3B] transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now ({businessConfig.contact.phoneDisplay})</span>
                </a>

                <a
                  href={whatsappServiceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#15803D] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#166534] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp for Battery Replacement</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
                <Image
                  src="/images/batteries/td-automotive-battery-rack.jpg"
                  alt="Automotive batteries stocked at Bandula Battery Moratuwa"
                  fill
                  sizes="(max-width: 1023px) calc(100vw - 2rem), 460px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* B. How the Service Works */}
      <section className="bg-[#F4F1EA] py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <SectionHeading
            label="Simple 4-Step Process"
            title="How the Service Works"
            description="From confirming the right battery specification to installation at your location."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs"
              >
                <span className="inline-block rounded bg-[#171B20] px-2.5 py-1 text-xs font-black text-[#D87943] mb-3">
                  Step {item.step}
                </span>
                <h3 className="text-base font-bold text-[#171B20]">{item.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* C. What Customers Should Provide & D. Compatibility and Safety */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* C. What Customers Should Provide */}
            <div className="rounded-xl border border-slate-200 bg-[#F4F1EA] p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#105452] mb-1">
                Before You Order
              </p>
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20] tracking-tight">
                What Details to Share
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Sharing these details helps our team identify the correct replacement battery for
                your vehicle before dispatch:
              </p>

              <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-slate-700">
                {customerChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#16834A] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* D. Battery Compatibility and Safety */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#105452] mb-1">
                Fitment &amp; Safety
              </p>
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20] tracking-tight">
                Battery Compatibility &amp; Safety
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Not every battery fits every car. The replacement battery must match your
                vehicle&apos;s exact requirements:
              </p>

              <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-slate-700">
                {compatibilityFactors.map((factor) => (
                  <li key={factor} className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="h-4 w-4 text-[#171B20] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 rounded-lg bg-amber-50 border border-amber-200/80 p-3 text-xs text-amber-900">
                Note: This service covers 12V automotive and 12V hybrid auxiliary batteries. It does
                not cover high-voltage hybrid traction battery installation.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* E. Service Availability & F. Why Choose Bandula Battery */}
      <section className="bg-[#F4F1EA] py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* E. Service Availability */}
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#171B20] mb-2">
                <Clock className="h-4 w-4 text-[#105452]" aria-hidden="true" />
                <span>Service Availability</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20]">
                Home Delivery vs. 24/7 Emergency Roadside Assistance
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our physical shop at {businessConfig.address.full} ({businessConfig.address.landmark}
                ) is open <strong>{businessConfig.hours.shopDisplay}</strong>. Please call or
                WhatsApp us to confirm home battery delivery and installation availability for your
                location.
              </p>
              <div className="mt-5 rounded-lg bg-[#171B20] p-5 text-white">
                <div className="flex items-center gap-2 text-[#D87943] text-xs font-bold uppercase tracking-wider mb-1">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  <span>24/7 Emergency Roadside Battery Assistance</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Need urgent roadside help outside regular shop hours? Bandula Battery offers a
                  separate 24/7 emergency roadside battery assistance service.
                </p>
                <a
                  href={businessConfig.contact.telHref}
                  className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#105452] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0B3D3B] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Request Emergency Battery Assistance</span>
                </a>
              </div>
            </div>

            {/* F. Why Choose Bandula Battery */}
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#105452] mb-1">
                Bandula Battery Parts &amp; Batteries
              </p>
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20]">
                Why Choose Bandula Battery
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                We combine automotive battery supply with practical diagnostics and support at our
                Moratuwa shop:
              </p>
              <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#16834A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Automotive battery supply for cars, motorcycles, and hybrid vehicles</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#16834A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Professional battery testing</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#16834A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Battery charging and battery replacement</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#16834A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Vehicle key programming</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#16834A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>24/7 emergency roadside battery assistance</span>
                </li>
              </ul>

              <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                <Link
                  href="/#battery-finder"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#171B20] hover:text-[#105452] transition-colors"
                >
                  <span>Check compatible batteries in our Battery Finder</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <div>
                  <Link
                    href="/blog/why-does-car-battery-drain"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#105452] hover:underline"
                  >
                    <span>Learn why car batteries go flat and how to prevent battery drain.</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* G. Frequently Asked Questions */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <SectionHeading
            label="FAQs"
            title="Frequently Asked Questions"
            description="Common questions about home car battery delivery, installation, and compatibility."
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-slate-200 bg-[#F4F1EA] p-5"
              >
                <div className="flex items-start gap-2.5">
                  <HelpCircle
                    className="h-4 w-4 text-[#105452] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#171B20]">{faq.q}</h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* H. Strong Bottom CTAs */}
      <section className="bg-[#171B20] py-12 sm:py-14 text-white">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D87943] mb-1">
                Ready to Arrange Delivery?
              </p>
              <h2 className="text-2xl font-black text-white sm:text-3xl">
                Contact Bandula Battery Now
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-300">
                {businessConfig.pricing.contactNote} {businessConfig.pricing.variationNote}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={businessConfig.contact.telHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#105452] px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#0B3D3B] transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call for Home Battery Delivery</span>
              </a>

              <a
                href={whatsappServiceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#15803D] px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#166534] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp for Battery Replacement</span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
