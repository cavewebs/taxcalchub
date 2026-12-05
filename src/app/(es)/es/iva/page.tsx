import { LocaleVatPage, localeVatMetadata } from "@/components/locale-pages";

export const metadata = localeVatMetadata("es-ES");

export default function Page() {
  return <LocaleVatPage locale="es-ES" />;
}
