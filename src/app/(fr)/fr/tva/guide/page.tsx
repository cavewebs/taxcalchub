import { LocaleVatGuidePage, localeVatGuideMetadata } from "@/components/locale-pages";

export const metadata = localeVatGuideMetadata("fr");

export default function Page() {
  return <LocaleVatGuidePage locale="fr" />;
}
