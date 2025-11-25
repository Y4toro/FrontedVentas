import { CustomerDataTableContent, CustomerDataTableHeader, ProductDataTableContent, ProductDataTableHeader } from "../molecules/Forms";

export function CustomerDataTable() {
  return (
    <>
    <div className="form-Customer container text-center gap-5">
        <CustomerDataTableHeader></CustomerDataTableHeader>
        <CustomerDataTableContent></CustomerDataTableContent>
    </div>
    {/*
      <div className="form-Customer container text-center gap-5">
        <div className="row-Customer-Head row align-items-start ">
          <ColumnCustomer cadena="Nombre"></ColumnCustomer>
          <ColumnCustomer cadena="Apellido Paterno"></ColumnCustomer>
          <ColumnCustomer cadena="Apellido Materno"></ColumnCustomer>
          <ColumnCustomer cadena="Carnet de Identidad"></ColumnCustomer>
          <ColumnCustomer cadena="Correo"></ColumnCustomer>
        </div>
              {data.map((properties:Cliente,ind)=>{
                return (
                  <>
                    <div className="row-Customer-row row align-items-start">
                      <ColumnCustomer cadena={properties.nombre} />
                      <ColumnCustomer cadena={properties.apellidoPaterno}  />
                      <ColumnCustomer cadena={properties.apellidoMaterno} />
                      <ColumnCustomer cadena={properties.ci} />
                      <ColumnCustomer >
                          {properties.correos.map((da,i)=>{
                            return(
                              <ColumnCustomer cadena={da.correoElectronico} key={i+ind+1}></ColumnCustomer>
                            );
                          })}

                      </ColumnCustomer>
                    </div>
                    <SeparationDivide/>
                  </>
                );
              })}
      </div>
      */}
    </>
  );
}

export function ProductDataTable() {
  return (
    <>
    <div className="form-Customer container text-center gap-5">
        <ProductDataTableHeader></ProductDataTableHeader>
        <ProductDataTableContent></ProductDataTableContent>
    </div>
    </>
  );
}