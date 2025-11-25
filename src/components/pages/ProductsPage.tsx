import { FormularioProduct } from "../organisms/FormularioProduct";
import { ProductDataTable } from "../organisms/TableInformation";

export function ProductsPage() {
    return(
        <>
        <FormularioProduct></FormularioProduct>
        <ProductDataTable></ProductDataTable>
        </>
    );
}