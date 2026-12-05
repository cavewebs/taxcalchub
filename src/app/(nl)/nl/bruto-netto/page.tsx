import { LocaleSalaryPage, localeSalaryMetadata } from "@/components/locale-pages";

export const metadata = localeSalaryMetadata("nl");

export default function Page() {
  return <LocaleSalaryPage locale="nl" />;
}
