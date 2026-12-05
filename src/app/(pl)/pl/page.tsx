import { LocaleHubPage, localeHubMetadata } from "@/components/locale-pages";

export const metadata = localeHubMetadata("pl");

export default function Page() {
  return <LocaleHubPage locale="pl" />;
}
