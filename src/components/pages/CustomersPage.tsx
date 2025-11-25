import { FormularioCliente } from "../organisms/FormularioProduct";
import { CustomerDataTable } from "../organisms/TableInformation";

export function ClientesPage() {
  return (
    <>
      <FormularioCliente></FormularioCliente>
      <CustomerDataTable></CustomerDataTable>
    </>
  );
}
