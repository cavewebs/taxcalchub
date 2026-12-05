import { LocaleVatGuidePage, localeVatGuideMetadata } from "@/components/locale-pages";

export const metadata = localeVatGuideMetadata("nl");

export default function Page() {
  return <LocaleVatGuidePage locale="nl" />;
}
