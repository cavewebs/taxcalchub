import { LocaleHubPage, localeHubMetadata } from "@/components/locale-pages";

export const metadata = localeHubMetadata("nl");

export default function Page() {
  return <LocaleHubPage locale="nl" />;
}
