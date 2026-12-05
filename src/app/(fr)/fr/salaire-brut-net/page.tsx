import { LocaleSalaryPage, localeSalaryMetadata } from "@/components/locale-pages";

export const metadata = localeSalaryMetadata("fr");

export default function Page() {
  return <LocaleSalaryPage locale="fr" />;
}
