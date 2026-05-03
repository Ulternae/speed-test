import { Kameron, Kadwa } from "next/font/google";
import { DomTranslationGuard } from "@/internal/guards/DomTranslationGuard";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { ViewTransition } from "react";
import { createSiteMetadata } from "@/lib/metadata";
import "@/app/globals.css";
import { getUserPreferences } from "@/lib/server/request/get-user-preferences";
import { AppearanceSwitcher } from "@/components/common/AppearanceSwitcher";

interface MainLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: Pick<MainLayoutProps, "params">) {
  const { locale } = await params;

  return createSiteMetadata(locale);
}

const kameron = Kameron({
  variable: "--font-kameron",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const kadwa = Kadwa({
  variable: "--font-kadwa",
  subsets: ["latin"],
  weight: "400",
});

const MainLayout = async ({ children, params }: MainLayoutProps) => {
  const { locale } = await params;

  const messages = await getMessages();
  const prefs = await getUserPreferences();

  return (
    <html
      lang={locale}
      className={`${prefs.theme ?? "dark"} notranslate`}
      translate="no"
    >
      <head>
        <DomTranslationGuard />
      </head>
      <body
        className={`${kadwa.variable} ${kameron.variable} antialiased transition-all duration-300 overflow-hidden`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ViewTransition>
            <main className="h-dvh transition-all duration-300 py-12 md:px-8 px-2">
              {children}
              <AppearanceSwitcher theme={prefs.theme ?? "dark"} />
            </main>
          </ViewTransition>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default MainLayout;
