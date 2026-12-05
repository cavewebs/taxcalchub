import { LocaleSalaryPage, localeSalaryMetadata } from "@/components/locale-pages";

export const metadata = localeSalaryMetadata("es-ES");

export default function Page() {
  return <LocaleSalaryPage locale="es-ES" />;
}
