import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { company } from "@/lib/company";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
  display: "swap",
});

const description =
  "Karya Negeri Teknologi membuat aplikasi yang ringan, jelas, dan mudah dipakai, dimulai dari kebutuhan sehari-hari para pekerja Indonesia.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: "#FAFAF7",
};

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: company.name,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: company.name,
    title: company.name,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: company.name,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
