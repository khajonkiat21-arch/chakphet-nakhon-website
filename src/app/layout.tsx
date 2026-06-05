import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-thai",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default:
      "ร้านจักรเพชรนคร | จำหน่ายและซ่อมจักรเย็บผ้าขอนแก่น",
    template: "%s | ร้านจักรเพชรนคร",
  },
  description:
    "จำหน่ายจักรเย็บผ้าอุตสาหกรรมและครัวเรือน ทั้งมือ 1 และมือ 2 พร้อมบริการซ่อมโดยผู้เชี่ยวชาญ มีหน้าร้านจริงที่ขอนแก่น ปรึกษาฟรีผ่าน Line",
  keywords: [
    "จักรเย็บผ้าขอนแก่น",
    "ร้านซ่อมจักรเย็บผ้าขอนแก่น",
    "จักรอุตสาหกรรมขอนแก่น",
    "จักรมือสองขอนแก่น",
    "ร้านจักรเพชรนคร",
  ],
  openGraph: {
    title: "ร้านจักรเพชรนคร | จำหน่ายและซ่อมจักรเย็บผ้าขอนแก่น",
    description:
      "จักรใหม่ จักรมือสอง และบริการซ่อมครบวงจร พร้อมคำแนะนำจากผู้เชี่ยวชาญ",
    locale: "th_TH",
    type: "website",
    url: "/",
    images: [
      {
        url: "/images/optimized/hero/hero-01.webp",
        width: 1200,
        height: 630,
        alt: "จักรเย็บผ้าอุตสาหกรรม ร้านจักรเพชรนคร",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={ibmPlexSansThai.variable}>{children}</body>
    </html>
  );
}
