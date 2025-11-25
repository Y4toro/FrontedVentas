const BASE_URL = "https://ventas-production-06b1.up.railway.app/api";

interface ClienteFormData {
  ci: string;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  correo: string;
}

export async function postCliente(data: ClienteFormData): Promise<any> {
  try {
    const params = new URLSearchParams({
      ci: data.ci,
      nombre: data.nombre,
      apellidop: data.apellidoPaterno,
      apellidom: data.apellidoMaterno,
      correo: data.correo,
    });

    const response = await fetch(`${BASE_URL}/Clientes?${params.toString()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) throw new Error(`Error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error creando cliente:", error);
    throw error;
  }
}

interface DireccionFormData {
  direccion: string;
  codigoDireccion: string;
  latitud: number;
  longitud: number;
}

export async function postDireccion(data: DireccionFormData): Promise<any> {
  try {
    const params = new URLSearchParams({
      direccion: data.direccion,
      codigoDireccion: data.codigoDireccion,
      latitud: data.latitud.toString(),
      longitud: data.longitud.toString(),
    });

    const response = await fetch(
      `${BASE_URL}/Direcciones?${params.toString()}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      }
    );

    if (!response.ok) throw new Error(`Error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error creando dirección:", error);
    throw error;
  }
}

interface PedidoFormData {
  codigoPedido: string;
  codigoEmpleado: number;
  nombreCliente: string;
  ci: string;
  codigoPromocion: string;
  envioDireccion: string;
  fechaEntrega: string;
}

export async function postPedido(data: PedidoFormData): Promise<any> {
  try {
    const params = new URLSearchParams({
      codigoPedido: data.codigoPedido,
      codigoEmpleado: data.codigoEmpleado.toString(),
      nombreCLiente: data.nombreCliente,
      ci: data.ci,
      codigoPromocion: data.codigoPromocion,
      envioDireccion: data.envioDireccion,
      fechaEntrega: data.fechaEntrega,
    });

    const response = await fetch(`${BASE_URL}/Pedidos?${params.toString()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) throw new Error(`Error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error creando pedido:", error);
    throw error;
  }
}

interface DetallePedidoFormData {
  codigoPedido: string;
  codigoProducto: string; // "0003,0002"
  producto: string; // "leche evaporada,leche liquida"
  cantidad: string; // "7,2"
  promocion: string;
}

export async function postDetallePedido(
  data: DetallePedidoFormData
): Promise<any> {
  try {
    const params = new URLSearchParams({
      codigoPedido: data.codigoPedido,
      codigoProducto: data.codigoProducto,
      producto: data.producto,
      cantidad: data.cantidad,
      promocion: data.promocion,
    });

    const response = await fetch(
      `${BASE_URL}/DetallePedidos?${params.toString()}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      }
    );

    if (!response.ok) throw new Error(`Error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error creando detalle pedido:", error);
    throw error;
  }
}

interface VentaFormData {
  idPedido: number;
  codigoTransaccion: number;
}

export async function postVenta(data: VentaFormData): Promise<any> {
  try {
    const params = new URLSearchParams({
      idPedido: data.idPedido.toString(),
      codigoTransaccion: data.codigoTransaccion.toString(),
    });

    const response = await fetch(`${BASE_URL}/Ventas?${params.toString()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) throw new Error(`Error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error creando venta:", error);
    throw error;
  }
}
