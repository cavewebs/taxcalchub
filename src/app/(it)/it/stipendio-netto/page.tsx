import { LocaleSalaryPage, localeSalaryMetadata } from "@/components/locale-pages";

export const metadata = localeSalaryMetadata("it");

export default function Page() {
  return <LocaleSalaryPage locale="it" />;
}
