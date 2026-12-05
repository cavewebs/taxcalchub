import { LocaleSalaryGuidePage, localeSalaryGuideMetadata } from "@/components/locale-pages";

export const metadata = localeSalaryGuideMetadata("fr");

export default function Page() {
  return <LocaleSalaryGuidePage locale="fr" />;
}
