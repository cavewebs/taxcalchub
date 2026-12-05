import { LocaleSalaryPage, localeSalaryMetadata } from "@/components/locale-pages";

export const metadata = localeSalaryMetadata("ja");

export default function Page() {
  return <LocaleSalaryPage locale="ja" />;
}
