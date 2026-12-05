import { LocaleSalaryGuidePage, localeSalaryGuideMetadata } from "@/components/locale-pages";

export const metadata = localeSalaryGuideMetadata("nl");

export default function Page() {
  return <LocaleSalaryGuidePage locale="nl" />;
}
