import { businessConfig, type BranchId } from "@/config/business";

export function buildWhatsAppUrl(message: string): string {
  const cleanedNumber = businessConfig.whatsapp.raw.replace(/\D/g, "");
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanedNumber}?text=${encoded}`;
}

export function buildBranchWhatsAppUrl(
  branchId: BranchId,
  lang: "en" | "si" = "en",
  customMessage?: string
): string {
  const branch = businessConfig.branches[branchId];
  const message =
    customMessage ||
    (lang === "si" ? branch.whatsapp.defaultMessageSi : branch.whatsapp.defaultMessageEn);
  return buildWhatsAppUrl(message);
}

export function buildServiceWhatsAppUrl(params: {
  service: "repair" | "charging" | "testing" | "general";
  branchId: BranchId;
  lang?: "en" | "si";
}): string {
  const { service, branchId, lang = "en" } = params;
  const branch = businessConfig.branches[branchId];

  if (lang === "si") {
    const branchLabel =
      branchId === "moratuwa"
        ? "බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් (මොරටුව ශාඛාව)"
        : "චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් (ගල්කිස්ස ශාඛාව)";
    const serviceLabel =
      service === "repair"
        ? "බැටරි අලුත්වැඩියාව"
        : service === "charging"
          ? "බැටරි චාජ් කිරීම"
          : service === "testing"
            ? "බැටරි පරීක්ෂාව"
            : "බැටරි සේවා";
    return buildWhatsAppUrl(
      `ආයුබෝවන් ${branchLabel}, ${serviceLabel} පිළිබඳව විමසීමට කැමැත්තෙමි.`
    );
  }

  const serviceName =
    service === "repair"
      ? "battery repair"
      : service === "charging"
        ? "battery charging"
        : service === "testing"
          ? "battery testing and condition diagnosis"
          : "battery repair or charging";

  return buildWhatsAppUrl(
    `Hello ${branch.name}, I would like to enquire about ${serviceName} at the ${branch.address.locality} branch.`
  );
}

export function buildBatteryFinderMessage(params: {
  vehicleType: string;
  make: string;
  model: string;
  year: string;
  branchId?: BranchId;
  additionalNotes?: string;
}): string {
  const branchLabel =
    params.branchId === "mount-lavinia"
      ? "Chandula Battery Sales & Service — Mount Lavinia Branch"
      : "Bandula Battery Sales And Service — Moratuwa Main Branch";

  const parts = [
    `*Bandula Battery Sales And Service — Battery Enquiry*`,
    `*Preferred Branch:* ${branchLabel}`,
    `Hello, I would like to check battery options for my vehicle:`,
    ``,
    `• *Vehicle Type:* ${params.vehicleType || "Not specified"}`,
    `• *Vehicle Make:* ${params.make || "Not specified"}`,
    `• *Vehicle Model:* ${params.model || "Not specified"}`,
    `• *Year / Engine:* ${params.year || "Not specified"}`,
  ];

  if (params.additionalNotes) {
    parts.push(`• *Notes / Current Battery:* ${params.additionalNotes}`);
  }

  parts.push(``, `Please let me know compatible battery models and availability. Thank you!`);

  return parts.join("\n");
}

export function buildProductEnquiryMessage(params: {
  productName: string;
  categoryName?: string;
  indicativePrice?: string;
  vehicleModel?: string;
  branchId?: BranchId;
}): string {
  const branchLabel =
    params.branchId === "mount-lavinia"
      ? "Chandula Battery Sales & Service (Mount Lavinia)"
      : "Bandula Battery Sales And Service (Moratuwa)";

  const parts = [
    `*Bandula Battery Sales And Service — Product Enquiry*`,
    `*Branch:* ${branchLabel}`,
    `Hello, I would like to enquire about the following battery:`,
    ``,
    `• *Battery:* ${params.productName}`,
  ];

  if (params.categoryName) {
    parts.push(`• *Category:* ${params.categoryName}`);
  }
  if (params.vehicleModel) {
    parts.push(`• *My Vehicle:* ${params.vehicleModel}`);
  }

  parts.push(``, `Could you please confirm current availability and fitment? Thank you!`);

  return parts.join("\n");
}

export function buildPartEnquiryMessage(params: {
  partCategory: string;
  partDetails?: string;
  vehicleDetails?: string;
}): string {
  const parts = [
    `*Bandula Battery Sales And Service — Enquiry*`,
    `Hello, I would like to enquire about:`,
    ``,
    `• *Category:* ${params.partCategory}`,
  ];

  if (params.vehicleDetails) {
    parts.push(`• *Vehicle Make / Model / Engine:* ${params.vehicleDetails}`);
  }
  if (params.partDetails) {
    parts.push(`• *Details:* ${params.partDetails}`);
  }

  parts.push(``, `Please let me know availability. Thank you!`);

  return parts.join("\n");
}

export function buildGeneralContactMessage(params: {
  name: string;
  phone: string;
  branchId?: BranchId;
  subject: string;
  vehicleDetails?: string;
  message: string;
}): string {
  const branch = businessConfig.branches[params.branchId ?? "moratuwa"];
  const parts = [
    `*Bandula Battery Sales And Service — Customer Enquiry*`,
    `• *Branch:* ${branch.name} (${branch.address.locality})`,
    `• *Customer Name:* ${params.name}`,
    `• *Contact Number:* ${params.phone}`,
    `• *Service / Topic:* ${params.subject}`,
  ];

  if (params.vehicleDetails) {
    parts.push(`• *Vehicle / Battery Details:* ${params.vehicleDetails}`);
  }

  parts.push(``, `*Message:*`, params.message);

  return parts.join("\n");
}
