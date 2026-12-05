import { LocaleVatPage, localeVatMetadata } from "@/components/locale-pages";

export const metadata = localeVatMetadata("es-MX");

export default function Page() {
  return <LocaleVatPage locale="es-MX" />;
}
