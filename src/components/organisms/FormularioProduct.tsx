import { ColButtonSubmit, ColFormularioCliente, ColFormularioProduct } from "../molecules/Forms";
import { ClienteServicioPost } from "../../services/apis/ClientesServicioPost";

export function FormularioCliente() {
    
  
  return (
    <>
      <form action="/submit-data" className="row g-3 needs-validation">
        <ColFormularioCliente
          value="Documento de Identidad"
          placeholder="Carnet de Identidad"
        ></ColFormularioCliente>
        <ColFormularioCliente
          value="Nombre"
          placeholder="Nombre"
        ></ColFormularioCliente>
        <ColFormularioCliente
          value="Apellido"
          placeholder="Apellido Paterno"
        ></ColFormularioCliente>
        <ColFormularioCliente
          value="Apellido Materno"
          placeholder="Apellido Materno"
        ></ColFormularioCliente>
        <ColFormularioCliente
          value="Correo Electrónico"
          placeholder="qwerty@gmail.com"
        ></ColFormularioCliente>
        <ColButtonSubmit onClick={()=>ClienteServicioPost({
            Ci:"",
            Nombre:"",
            ApellidoPaterno:"",
            ApellidoMaterno:"",
            Correos:[{correoElectronico:""}]
        })}></ColButtonSubmit>
      </form>
    </>
  );
}

export function FormularioProduct(){
    return (
      <>
        <form action="/submit-data" className="row g-3 needs-validation">
          <ColFormularioProduct value="Codigo del Producto" placeholder="12341"></ColFormularioProduct>
          <ColFormularioProduct value="Nombre" placeholder="Nombre"></ColFormularioProduct>
          <ColFormularioProduct value="Precio Unitario" placeholder="Ejemplo: 25.00"></ColFormularioProduct>
          <ColFormularioProduct value="Fecha de Vencimiento" placeholder="Ejemplo: dd/MM/yyyy 21/12/2025"></ColFormularioProduct>
          <ColButtonSubmit></ColButtonSubmit>
        </form>
      </>
    );
}
