import { LocaleSalaryPage, localeSalaryMetadata } from "@/components/locale-pages";

export const metadata = localeSalaryMetadata("pl");

export default function Page() {
  return <LocaleSalaryPage locale="pl" />;
}
