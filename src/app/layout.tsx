import type { Metadata } from "next";
import { Be_Vietnam_Pro, Geist_Mono } from "next/font/google";
import "./globals.css";
import { getDict, getLang } from "@/i18n";
import { I18nProvider } from "@/components/I18nProvider";
import { AppShell } from "@/components/AppShell";
import { getCurrentUser } from "@/server/auth/session";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Smart Parking",
  description: "Smart Parking Management System",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await getLang();
  const dict = getDict(lang);
  const user = await getCurrentUser();

  return (
    <html lang={lang}>
      <body
        className={`${beVietnamPro.variable} ${geistMono.variable} antialiased`}
      >
        <I18nProvider lang={lang} dict={dict}>
          <AppShell user={user}>{children}</AppShell>
        </I18nProvider>
      </body>
    </html>
  );
}
