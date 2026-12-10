import type { Metadata } from "next";
import RootShell from "@/components/layout/root-shell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildPageMetadata({ locale: "si" }),
  icons: {
    icon: "/logo.jpeg",
    apple: "/logo.jpeg",
  },
};

export default function SiRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootShell lang="si">{children}</RootShell>;
}
