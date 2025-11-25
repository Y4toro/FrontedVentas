export interface DetalleProductoPedido {
  codigoProducto: string;
  nombreProducto: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
  total: number;
}

export interface Pedido {
  codigoPedido: string;
  identificadorEmpleado: number;
  nombreCliente: string;
  codigoPromocion: string;
  direccionEnvio: string;
  fechaCreacion: string;
  fechaEntrega: string;
  pedidos: DetalleProductoPedido[];
}

const URL = "https://ventas-production-06b1.up.railway.app/api/Pedidos";

export async function getPedidos(): Promise<Pedido[]> {
  try {
    const response = await fetch(URL);
    if (!response.ok) throw new Error(`Error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching pedidos:", error);
    throw error;
  }
}
