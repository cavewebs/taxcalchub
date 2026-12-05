import { LocaleVatPage, localeVatMetadata } from "@/components/locale-pages";

export const metadata = localeVatMetadata("nl");

export default function Page() {
  return <LocaleVatPage locale="nl" />;
}
