import type { Locale } from "@/lib/i18n";

export interface FaqItem {
  q: string;
  a: string;
}

export function getHomeFaqs(lang: Locale): FaqItem[] {
  if (lang === "si") {
    return [
      {
        q: "මෝටර් රථ බැටරියක් අලුත්වැඩියා කළ හැකිද?",
        a: "බැටරියේ වර්ගය, භෞතික තත්ත්වය සහ පරීක්ෂණ ප්‍රතිඵල මත පදනම්ව සුදුසු බැටරි අලුත්වැඩියා කළ හැකිය. කෙසේ වෙතත්, අභ්‍යන්තර තහඩු හානි වූ, ඉදිමුණු හෝ කාන්දු වන බැටරි අලුත්වැඩියා කළ නොහැකි අතර ඒවා පරීක්ෂාවෙන් පසු ආරක්ෂිතව ප්‍රතිස්ථාපනය කළ යුතුය.",
      },
      {
        q: "දුර්වල වූ බැටරියක් නැවත චාජ් කළ හැකිද?",
        a: "බැටරිය අභ්‍යන්තරව හානි වී නොමැති නම්, විදුලිය බැස ගිය බැටරියක් බොහෝ විට නැවත චාජ් කළ හැකිය. බැටරියේ තත්ත්වය පරීක්ෂා කිරීමෙන් පසු චාජ් කිරීම සුදුසුද යන්න අපි ඔබට දන්වන්නෙමු.",
      },
      {
        q: "බැටරියක් අලුත්වැඩියා කිරීම වෙනුවට අලුත් බැටරියක් මාරු කළ යුත්තේ කවදාද?",
        a: "බැටරියේ ආයු කාලය අවසන් වී ඇති විට, චාජ් රඳවා ගැනීමට නොහැකි විට, ඉදිමී ඇති විට හෝ පරීක්ෂණයේදී අභ්‍යන්තර සෛල දෝෂ පෙන්නුම් කරන විට අලුත් බැටරියක් යෙදීම වඩාත් සුදුසුය.",
      },
      {
        q: "මෝටර් රථ බැටරියක් ඉක්මනින් බැස යන්නේ ඇයි?",
        a: "වාහනයේ විදුලි පහන් දැල්වී තිබීම, ඕල්ටනේටරයේ (alternator) දෝෂ, පැරණි බැටරියක් වීම, වාහනය දිගු කලක් ධාවනය නොකිරීම හෝ වයරින් පද්ධතියේ විදුලි කාන්දු වීම් නිසා බැටරිය බැස යා හැකිය.",
      },
      {
        q: "මට මගේ බැටරිය චාජ් කිරීම සඳහා ගෙන ආ හැකිද?",
        a: "ඔව්. මොරටුව බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ප්‍රධාන ශාඛාවට හෝ ගල්කිස්ස චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ශාඛාවට ඔබේ බැටරිය ගෙනැවිත් පරීක්ෂා කර චාජ් කර ගත හැකිය.",
      },
      {
        q: "බැටරි තත්ත්ව පරීක්ෂාවකදී සිදුවන්නේ කුමක්ද?",
        a: "බැටරියේ වෝල්ටීයතාවය, චාජ් රඳවා ගැනීමේ හැකියාව, භෞතික තත්ත්වය සහ ටර්මිනල් සම්බන්ධතා පරීක්ෂා කර බැටරිය චාජ් කිරීමට, අලුත්වැඩියා කිරීමට හෝ මාරු කිරීමට සුදුසුද යන්න පැහැදිලි කර දෙනු ලැබේ.",
      },
      {
        q: "මා යා යුත්තේ කුමන ශාඛාවටද?",
        a: "මොරටුව අවට සිටී නම් නො. 05, පැරණි ගාලු පාර, මොරටුව හි පිහිටි බන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ප්‍රධාන ශාඛාවට පිවිසිය හැකිය. ගල්කිස්ස අවට සිටී නම් නො. 227, ටෙම්ප්ලර්ස් පාර, ගල්කිස්ස හි පිහිටි චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ශාඛාවට පිවිසිය හැකිය.",
      },
      {
        q: "ශාඛා දෙක සම්බන්ධ කර ගන්නේ කෙසේද?",
        a: "මොරටුව ප්‍රධාන ශාඛාව: 011-2641053, 077-2538789 හෝ 077-7438888. ගල්කිස්ස චන්දුල බැටරි සේල්ස් ඇන්ඩ් සර්විස් ශාඛාව: 011-4374432. WhatsApp: 077-7438888.",
      },
    ];
  }

  return [
    {
      q: "Can a car battery be repaired?",
      a: "Some batteries can be repaired or reconditioned depending on the battery type, physical condition, and inspection results. However, batteries that are swollen, leaking, cracked, or have severely damaged internal plates cannot be safely repaired and should be replaced.",
    },
    {
      q: "Can a weak battery be recharged?",
      a: "If a battery is discharged but still internally healthy, controlled battery charging can often restore its charge. We inspect the battery condition first because charging alone cannot restore a battery that has reached the end of its service life.",
    },
    {
      q: "When should a car battery be replaced instead of repaired?",
      a: "Replacement is recommended when the battery fails load/health testing, will not hold a charge after charging, shows physical swelling or leakage, or has worn-out internal cells.",
    },
    {
      q: "Why does a car battery lose charge?",
      a: "Common reasons include lights or accessories left on, infrequent short-trip driving, a weak alternator or charging system fault, corroded terminals, parasitic electrical drain, or normal battery aging.",
    },
    {
      q: "Can I bring my battery for charging?",
      a: "Yes. You can bring your vehicle or loose battery to Bandula Battery Sales And Service in Moratuwa or our Mount Lavinia branch, Chandula Battery Sales & Service, for inspection and charging.",
    },
    {
      q: "What happens during a battery health test?",
      a: "We inspect the battery casing and terminals, check voltage and charge state, and assess whether the battery is suitable for charging, repair, or requires replacement.",
    },
    {
      q: "Which branch should I visit?",
      a: "Visit our main branch, Bandula Battery Sales And Service at No. 05, Old Galle Road, Moratuwa, or our Mount Lavinia branch, Chandula Battery Sales & Service at No. 227, Templers Road, Mount Lavinia.",
    },
    {
      q: "How can I contact both branches?",
      a: "Moratuwa Main Branch: 011-2641053, 077-2538789, or 077-7438888. Chandula Battery Sales & Service (Mount Lavinia): 011-4374432. Shared WhatsApp: 077-7438888.",
    },
  ];
}
