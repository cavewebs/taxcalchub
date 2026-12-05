import { LocaleVatPage, localeVatMetadata } from "@/components/locale-pages";

export const metadata = localeVatMetadata("ja");

export default function Page() {
  return <LocaleVatPage locale="ja" />;
}
