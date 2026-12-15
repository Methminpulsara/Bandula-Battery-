import { Phone, MessageCircle } from "lucide-react";
import { businessConfig } from "@/config/business";
import { buildBranchWhatsAppUrl } from "@/lib/whatsapp";
import type { Locale } from "@/lib/i18n";

export default function MobileCallCta({ lang = "en" }: { lang?: Locale }) {
  const isSi = lang === "si";
  const mainBranch = businessConfig.branches.moratuwa;
  const whatsappUrl = buildBranchWhatsAppUrl("moratuwa", lang);

  return (
    <div className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 flex items-center gap-2 rounded-2xl glass-dark p-1.5 sm:hidden">
      <a
        href={mainBranch.primaryPhone.telHref}
        aria-label={
          isSi
            ? `මොරටුව ප්‍රධාන ශාඛාව අමතන්න: ${mainBranch.primaryPhone.display}`
            : `Call Moratuwa Main Branch at ${mainBranch.primaryPhone.display}`
        }
        className="flex flex-1 min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#F81E0E] px-3 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#D91608] transition-colors"
      >
        <Phone className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
        <span>{isSi ? "අමතන්න" : "Call Now"}</span>
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          isSi
            ? `WhatsApp මගින් සම්බන්ධ වන්න: ${businessConfig.whatsapp.display}`
            : `WhatsApp Bandula Battery Sales And Service at ${businessConfig.whatsapp.display}`
        }
        className="flex flex-1 min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1ebe5d] transition-colors"
      >
        <MessageCircle className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
        <span>{isSi ? "WhatsApp කරන්න" : "WhatsApp"}</span>
      </a>
    </div>
  );
}
