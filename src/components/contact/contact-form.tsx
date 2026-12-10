"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle2, MessageCircle } from "lucide-react";
import { buildGeneralContactMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { isSinhalaPath, type Locale } from "@/lib/i18n";
import type { ContactFormData } from "@/types";

const serviceOptionsEn = [
  "Car Battery Enquiry",
  "Three-Wheeler Battery Enquiry",
  "Motorcycle Battery Enquiry",
  "Car Covers",
  "Car Sun Shade Covers",
  "Battery Fitment Check",
  "Other Question",
];

const serviceOptionsSi = [
  "කාර් බැටරි විමසීම",
  "ත්‍රීවීල් බැටරි විමසීම",
  "මෝටර් සයිකල් බැටරි විමසීම",
  "කාර් කවර් (Car Covers)",
  "සන් ෂේඩ් කවර් (Sun Shade Covers)",
  "බැටරි ගැළපුම් පරීක්ෂාව",
  "වෙනත් විමසීමක්",
];

export default function ContactForm({ lang = "en" }: { lang?: Locale }) {
  const pathname = usePathname() || "/";
  const isSi = isSinhalaPath(pathname) || lang === "si";
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);
  const [submittedSubject, setSubmittedSubject] = useState<string>("");

  const schema = useMemo(
    () =>
      z.object({
        name: z
          .string()
          .min(2, isSi ? "කරුණාකර ඔබේ නම ඇතුළත් කරන්න" : "Please enter your name"),
        phone: z
          .string()
          .min(
            7,
            isSi ? "කරුණාකර වලංගු දුරකථන අංකයක් ඇතුළත් කරන්න" : "Please enter a valid contact number"
          ),
        subject: z
          .string()
          .min(1, isSi ? "කරුණාකර ඔබට අවශ්‍ය සේවාව තෝරන්න" : "Please choose what you need"),
        vehicleDetails: z.string().optional(),
        message: z
          .string()
          .min(
            5,
            isSi ? "කරුණාකර ඔබේ විමසීම කෙටියෙන් සඳහන් කරන්න" : "Please provide brief details of your request"
          ),
      }),
    [isSi]
  );

  const serviceOptions = isSi ? serviceOptionsSi : serviceOptionsEn;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      subject: serviceOptions[0],
      vehicleDetails: "",
      message: "",
    },
  });

  function onSubmit(data: ContactFormData) {
    const message = buildGeneralContactMessage(data);
    const whatsappUrl = buildWhatsAppUrl(message);

    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }

    setPreparedWhatsAppUrl(whatsappUrl);
    setSubmittedSubject(data.subject);
    reset({
      name: "",
      phone: "",
      subject: serviceOptions[0],
      vehicleDetails: "",
      message: "",
    });
  }

  return (
    <div className="rounded-xl bg-white p-5 sm:p-6 shadow-2xs border border-slate-200">
      <div className="mb-4">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#105452] block mb-1">
          {isSi ? "විමසීමක් යවන්න" : "Send an Inquiry"}
        </span>
        <h2 className="text-xl font-black text-[#171B20] tracking-tight">
          {isSi ? "WhatsApp හරහා Bandula Battery අමතන්න" : "Message Bandula Battery via WhatsApp"}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {isSi
            ? "පහත විස්තර පුරවා අපගේ WhatsApp අංකයට (011-2641053) කෙලින්ම යොමු කරන්න."
            : "Fill in your request below and send it directly to our WhatsApp desk (011-2641053)."}
        </p>
      </div>

      {preparedWhatsAppUrl ? (
        <div className="rounded-xl bg-emerald-50 p-5 border border-emerald-200 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-[#16834A] mb-3">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="text-base font-bold text-emerald-900">
            {isSi ? "WhatsApp පණිවිඩය සූදානම්" : "WhatsApp Enquiry Prepared"}
          </h3>
          <p className="mt-1 text-sm text-emerald-800 max-w-md mx-auto">
            {isSi
              ? `"${submittedSubject}" සඳහා ඔබගේ විමසීම සූදානම්ය. WhatsApp හි පණිවිඩය පරීක්ෂා කර යවන්න.`
              : `Your enquiry for “${submittedSubject}” is ready. Review and send the message in WhatsApp.`}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href={preparedWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#166534] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{isSi ? "WhatsApp විවෘත කරන්න" : "Open WhatsApp"}</span>
            </a>
            <button
              type="button"
              onClick={() => setPreparedWhatsAppUrl(null)}
              className="inline-flex min-h-[44px] items-center rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-[#171B20] hover:bg-slate-50 transition-colors"
            >
              {isSi ? "වෙනත් විමසීමක් යවන්න" : "Send another enquiry"}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5" noValidate>
          {/* Row 1: Name & Contact Number */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
              >
                {isSi ? "ඔබේ නම" : "Your Name"} <span className="text-[#105452]">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder={isSi ? "ඔබේ නම ඇතුළත් කරන්න" : "Enter your name"}
                {...register("name")}
                className="min-h-[44px] w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#105452] focus:bg-white focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-xs font-medium text-[#105452]">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
              >
                {isSi ? "දුරකථන අංකය" : "Contact Number"} <span className="text-[#105452]">*</span>
              </label>
              <input
                id="contact-phone"
                type="tel"
                placeholder={isSi ? "උදා: 077 743 8888" : "e.g. 077 743 8888"}
                {...register("phone")}
                className="min-h-[44px] w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#105452] focus:bg-white focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-xs font-medium text-[#105452]">{errors.phone.message}</p>
              )}
            </div>
          </div>

          {/* Row 2: Subject & Optional Vehicle */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
              >
                {isSi ? "ඔබට අවශ්‍ය කුමක්ද?" : "What do you need?"}{" "}
                <span className="text-[#105452]">*</span>
              </label>
              <select
                id="contact-subject"
                {...register("subject")}
                className="min-h-[44px] w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-[#105452] focus:bg-white focus:outline-none"
              >
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.subject && (
                <p className="mt-1 text-xs font-medium text-[#105452]">{errors.subject.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-vehicle"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
              >
                {isSi ? "වාහනයේ විස්තර (විකල්ප)" : "Vehicle Details (Optional)"}
              </label>
              <input
                id="contact-vehicle"
                type="text"
                placeholder={isSi ? "උදා: Toyota Aqua 2015, Bajaj RE" : "e.g. Toyota Aqua 2015, Bajaj RE"}
                {...register("vehicleDetails")}
                className="min-h-[44px] w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#105452] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Row 3: Message */}
          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
            >
              {isSi ? "විමසීම් විස්තර" : "Enquiry Details"} <span className="text-[#105452]">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={3}
              placeholder={
                isSi
                  ? "ඔබගේ බැටරි අංකය, වාහන මාදිලිය හෝ අවශ්‍ය අමතර කොටස සඳහන් කරන්න..."
                  : "Share your battery code, vehicle model, or cover enquiry..."
              }
              {...register("message")}
              className="w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#105452] focus:bg-white focus:outline-none resize-y"
            />
            {errors.message && (
              <p className="mt-1 text-xs font-medium text-[#105452]">{errors.message.message}</p>
            )}
          </div>

          {/* Submit Button immediately after final field */}
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#105452] px-6 py-3 text-sm font-bold text-white shadow-2xs hover:bg-[#0B3D3B] active:bg-[#0B3D3B] disabled:opacity-50 transition-colors"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{isSi ? "විමසීම යවන්න" : "Send Inquiry"}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
