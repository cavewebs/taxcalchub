import { LocaleHubPage, localeHubMetadata } from "@/components/locale-pages";

export const metadata = localeHubMetadata("ja");

export default function Page() {
  return <LocaleHubPage locale="ja" />;
}
