import { LocaleVatPage, localeVatMetadata } from "@/components/locale-pages";

export const metadata = localeVatMetadata("fr");

export default function Page() {
  return <LocaleVatPage locale="fr" />;
}
