import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { createTranslator } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";

type MetadataValues = Record<string, string | number>;

function resolveMetadataLocale(locale: string): Locale {
  return hasLocale(routing.locales, locale)
    ? (locale as Locale)
    : routing.defaultLocale;
}

async function getMetadataMessages(locale: string) {
  const resolvedLocale = resolveMetadataLocale(locale);

  return (await import(`../messages/${resolvedLocale}/metadata.json`)).default;
}

interface CreatePageMetadataOptions {
  locale: string;
  page: string;
  values?: MetadataValues;
}

export async function createPageMetadata({
  locale,
  page,
  values,
}: CreatePageMetadataOptions): Promise<Metadata> {
  const resolvedLocale = resolveMetadataLocale(locale);
  const messages = await getMetadataMessages(locale);
  const t = createTranslator({
    locale: resolvedLocale,
    messages,
    namespace: `pages.${page}`,
  });

  return {
    title: t("title", values),
    description: t("description", values),
  };
}

export async function createSiteMetadata(locale: string): Promise<Metadata> {
  const resolvedLocale = resolveMetadataLocale(locale);
  const messages = await getMetadataMessages(locale);
  const t = createTranslator({
    locale: resolvedLocale,
    messages,
    namespace: "site",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}
