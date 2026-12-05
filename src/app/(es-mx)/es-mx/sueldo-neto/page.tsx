import { LocaleSalaryPage, localeSalaryMetadata } from "@/components/locale-pages";

export const metadata = localeSalaryMetadata("es-MX");

export default function Page() {
  return <LocaleSalaryPage locale="es-MX" />;
}
