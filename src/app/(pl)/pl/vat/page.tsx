import { LocaleVatPage, localeVatMetadata } from "@/components/locale-pages";

export const metadata = localeVatMetadata("pl");

export default function Page() {
  return <LocaleVatPage locale="pl" />;
}
