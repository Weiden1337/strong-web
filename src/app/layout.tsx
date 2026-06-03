import type { Metadata, Viewport } from "next";
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://strongweb.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Strong Web — сайты и автоматизация для бизнеса",
  description:
    "Digital-студия: разработка сайтов под ключ, CRM, автоматизация бизнеса и IT-сопровождение в Казахстане.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    title: "Strong Web — сайты и автоматизация для бизнеса",
    description:
      "Digital-студия: разработка сайтов под ключ, CRM, автоматизация бизнеса и IT-сопровождение в Казахстане.",
    images: [
      {
        url: "/social/ru/og-share-ru.png",
        width: 1200,
        height: 630,
        alt: "Strong Web — сайты и автоматизация для бизнеса",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Strong Web — сайты и автоматизация для бизнеса",
    description:
      "Digital-студия: разработка сайтов под ключ, CRM, автоматизация бизнеса и IT-сопровождение в Казахстане.",
    images: ["/social/ru/og-share-ru.png"],
  },
  icons: {
    icon: "/brand/logo-mark.svg",
    apple: "/social/ru/avatar-ru.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#030508",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${syne.variable} ${dmSans.variable} ${jetbrains.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="bg-void text-accent-soft antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
