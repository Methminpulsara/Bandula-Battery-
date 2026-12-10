"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Navigation,
  Send,
} from "lucide-react";
import Container from "@/components/shared/container";
import Breadcrumb from "@/components/shared/breadcrumb";
import { businessConfig, type BranchId } from "@/config/business";
import { buildBranchWhatsAppUrl, buildGeneralContactMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { localizeHref, type Locale } from "@/lib/i18n";

export default function BandulaContactPage({ lang = "en" }: { lang?: Locale }) {
  const isSi = lang === "si";
  const mainBranch = businessConfig.branches.moratuwa;
  const subBranch = businessConfig.branches["mount-lavinia"];

  const [branchId, setBranchId] = useState<BranchId>("moratuwa");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(isSi ? "බැටරි අලුත්වැඩියාව" : "Battery Repair");
  const [vehicleDetails, setVehicleDetails] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError(
        isSi
          ? "කරුණාකර ඔබේ නම, දුරකථන අංකය සහ පණිවිඩය ඇතුළත් කරන්න."
          : "Please enter your name, phone number, and message."
      );
      return;
    }
    setError("");
    const text = buildGeneralContactMessage({
      name: name.trim(),
      phone: phone.trim(),
      branchId,
      subject,
      vehicleDetails: vehicleDetails.trim() || undefined,
      message: message.trim(),
    });
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="bg-[#F4F1EA] text-[#171B20]">
      <section className="border-b border-[#D9DED9] bg-[#171B20] py-10 sm:py-12 text-[#F4F1EA]">
        <Container>
          <Breadcrumb
            items={[
              { label: isSi ? "මුල් පිටුව" : "Home", href: localizeHref("/", lang) },
              { label: isSi ? "සම්බන්ධ වන්න" : "Contact" },
            ]}
          />
          <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
            {isSi
              ? "අපගේ ශාඛා දෙක හා සම්බන්ධ වන්න"
              : "Contact Bandula Battery & Chandula Battery"}
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#F4F1EA]/80">
            {isSi
              ? "මොරටුව ප්‍රධාන ශාඛාව හෝ ගල්කිස්ස චන්දුල බැටරි අනුබද්ධ ශාඛාව වෙත පිවිසෙන්න, අමතන්න, හෝ WhatsApp මගින් විමසන්න."
              : "Reach our Moratuwa main branch (Bandula Battery Sales & Service) or our Mount Lavinia sub-branch (Chandula Battery) by phone, WhatsApp, or in person."}
          </p>
        </Container>
      </section>

      {/* Two-Location Contact Cards */}
      <section className="border-b border-[#D9DED9] bg-[#FFFFFF] py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Moratuwa Card */}
            <article className="rounded-lg border-2 border-[#105452] bg-[#F4F1EA] p-6">
              <span className="inline-block rounded bg-[#105452] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                {isSi ? mainBranch.relationshipLabelSi : mainBranch.relationshipLabel}
              </span>
              <h2 className="mt-3 text-2xl font-black text-[#171B20]">{mainBranch.name}</h2>

              <div className="mt-4 space-y-3 text-sm text-[#171B20]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D87943]" aria-hidden="true" />
                  <span>{mainBranch.address.full}</span>
                </p>
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#105452]" aria-hidden="true" />
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {mainBranch.phones.map((p) => (
                      <a key={p.raw} href={p.telHref} className="font-bold text-[#171B20] hover:text-[#105452] hover:underline">
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#68736F]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#105452]" aria-hidden="true" />
                  <div>
                    <p>{isSi ? mainBranch.hours.weekdayDisplaySi : mainBranch.hours.weekdayDisplayEn}</p>
                    <p>{isSi ? mainBranch.hours.sundayDisplaySi : mainBranch.hours.sundayDisplayEn}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <a
                  href={mainBranch.primaryPhone.telHref}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded bg-[#171B20] px-3 py-2 text-xs font-bold text-white hover:bg-[#105452]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D87943]" aria-hidden="true" />
                  <span>{isSi ? "මොරටුව අමතන්න" : "Call Moratuwa"}</span>
                </a>
                <a
                  href={mainBranch.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded border border-[#D9DED9] bg-white px-3 py-2 text-xs font-bold text-[#171B20] hover:bg-[#F4F1EA]"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#D87943]" aria-hidden="true" />
                  <span>{isSi ? "මගපෙන්වීම" : "Get Directions"}</span>
                </a>
                <a
                  href={buildBranchWhatsAppUrl("moratuwa", lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded bg-[#25D366] px-3 py-2 text-xs font-bold text-[#171B20] hover:bg-[#1EC05B]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </article>

            {/* Mount Lavinia Card */}
            <article className="rounded-lg border border-[#D9DED9] bg-[#F4F1EA] p-6">
              <span className="inline-block rounded bg-[#171B20] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F4F1EA]">
                {isSi ? subBranch.relationshipLabelSi : subBranch.relationshipLabel}
              </span>
              <h2 className="mt-3 text-2xl font-black text-[#171B20]">{subBranch.name}</h2>

              <div className="mt-4 space-y-3 text-sm text-[#171B20]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D87943]" aria-hidden="true" />
                  <span>{subBranch.address.full}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#105452]" aria-hidden="true" />
                  <a href={subBranch.primaryPhone.telHref} className="font-bold text-[#171B20] hover:text-[#105452] hover:underline">
                    {subBranch.primaryPhone.display}
                  </a>
                </p>
                <p className="flex items-start gap-2.5 text-xs text-[#68736F]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#105452]" aria-hidden="true" />
                  <span>{isSi ? subBranch.hours.unverifiedNoteSi : subBranch.hours.unverifiedNoteEn}</span>
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <a
                  href={subBranch.primaryPhone.telHref}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded bg-[#171B20] px-3 py-2 text-xs font-bold text-white hover:bg-[#105452]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D87943]" aria-hidden="true" />
                  <span>{isSi ? "ගල්කිස්ස අමතන්න" : "Call Mt. Lavinia"}</span>
                </a>
                <a
                  href={subBranch.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded border border-[#D9DED9] bg-white px-3 py-2 text-xs font-bold text-[#171B20] hover:bg-[#F4F1EA]"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#D87943]" aria-hidden="true" />
                  <span>{isSi ? "මගපෙන්වීම" : "Get Directions"}</span>
                </a>
                <a
                  href={buildBranchWhatsAppUrl("mount-lavinia", lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded bg-[#25D366] px-3 py-2 text-xs font-bold text-[#171B20] hover:bg-[#1EC05B]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </article>
          </div>
        </Container>
      </section>

      {/* WhatsApp Enquiry Form */}
      <section className="bg-[#F4F1EA] py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-2xl rounded-lg border border-[#D9DED9] bg-[#FFFFFF] p-6 sm:p-8">
            <h2 className="text-2xl font-black text-[#171B20]">
              {isSi ? "WhatsApp හරහා විමසීමක් යවන්න" : "Send a WhatsApp Enquiry"}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#68736F]">
              {isSi
                ? `ඔබේ විස්තර පුරවා ${businessConfig.whatsapp.display} WhatsApp අංකයට සෘජුවම පණිවිඩයක් යවන්න.`
                : `Fill in your details below to open a prefilled WhatsApp message to ${businessConfig.whatsapp.display}.`}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#171B20] mb-1.5">
                  {isSi ? "ශාඛාව තෝරන්න" : "Select Branch"}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { id: "moratuwa" as const, label: isSi ? "මොරටුව — බන්දුල බැටරි" : "Moratuwa — Bandula Battery" },
                    { id: "mount-lavinia" as const, label: isSi ? "ගල්කිස්ස — චන්දුල බැටරි" : "Mount Lavinia — Chandula Battery" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBranchId(opt.id)}
                      className={`rounded border px-3.5 py-2.5 text-xs font-bold text-left transition-colors ${
                        branchId === opt.id
                          ? "border-[#105452] bg-[#105452] text-white"
                          : "border-[#D9DED9] bg-[#F4F1EA] text-[#171B20] hover:bg-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-[#171B20] mb-1">
                    {isSi ? "ඔබේ නම *" : "Your Name *"}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isSi ? "උදා: කමල් පෙරේරා" : "e.g. Kamal Perera"}
                    className="w-full rounded border border-[#D9DED9] px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-bold text-[#171B20] mb-1">
                    {isSi ? "දුරකථන අංකය *" : "Phone Number *"}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="077 743 8888"
                    className="w-full rounded border border-[#D9DED9] px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-bold text-[#171B20] mb-1">
                    {isSi ? "අවශ්‍ය සේවාව" : "Service Needed"}
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded border border-[#D9DED9] px-3 py-2.5 text-sm bg-white"
                  >
                    <option value={isSi ? "බැටරි අලුත්වැඩියාව" : "Battery Repair"}>
                      {isSi ? "බැටරි අලුත්වැඩියාව" : "Battery Repair"}
                    </option>
                    <option value={isSi ? "බැටරි චාජ් කිරීම" : "Battery Charging"}>
                      {isSi ? "බැටරි චාජ් කිරීම" : "Battery Charging"}
                    </option>
                    <option value={isSi ? "බැටරි පරීක්ෂාව" : "Battery Testing"}>
                      {isSi ? "බැටරි පරීක්ෂාව" : "Battery Testing"}
                    </option>
                    <option value={isSi ? "නව බැටරි විමසීම" : "Battery Replacement / Sales"}>
                      {isSi ? "නව බැටරි විමසීම" : "Battery Replacement / Sales"}
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-vehicle" className="block text-xs font-bold text-[#171B20] mb-1">
                    {isSi ? "වාහනය / බැටරි වර්ගය (විකල්ප)" : "Vehicle / Battery (Optional)"}
                  </label>
                  <input
                    id="contact-vehicle"
                    type="text"
                    value={vehicleDetails}
                    onChange={(e) => setVehicleDetails(e.target.value)}
                    placeholder={isSi ? "උදා: Toyota Aqua / 40B19L" : "e.g. Toyota Aqua / 40B19L"}
                    className="w-full rounded border border-[#D9DED9] px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold text-[#171B20] mb-1">
                  {isSi ? "පණිවිඩය *" : "Message *"}
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isSi
                      ? "ඔබේ බැටරි ගැටලුව කෙටියෙන් සඳහන් කරන්න..."
                      : "Briefly describe your battery repair or charging requirement..."
                  }
                  className="w-full rounded border border-[#D9DED9] px-3 py-2.5 text-sm"
                />
              </div>

              {error && <p className="text-xs font-semibold text-[#D87943]">{error}</p>}

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded bg-[#25D366] px-5 py-3 text-sm font-bold text-[#171B20] hover:bg-[#1EC05B] transition-colors"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{isSi ? "WhatsApp මගින් යවන්න" : "Send via WhatsApp"}</span>
              </button>
            </form>
          </div>
        </Container>
      </section>
    </div>
  );
}
