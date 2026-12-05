import { LocaleSalaryGuidePage, localeSalaryGuideMetadata } from "@/components/locale-pages";

export const metadata = localeSalaryGuideMetadata("ja");

export default function Page() {
  return <LocaleSalaryGuidePage locale="ja" />;
}
