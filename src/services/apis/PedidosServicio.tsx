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

export interface ProductoVenta {
  codigo: string;
  nombre: string;
  precio: number;
}

const URL = "https://ventas-production-06b1.up.railway.app/api/Pedidos";
const URL_PRODUCTOS_VENTAS =
  "https://almacenlp-production-3050.up.railway.app/api/Productos/Ventas";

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

export async function getProductosVentas(): Promise<ProductoVenta[]> {
  try {
    const response = await fetch(URL_PRODUCTOS_VENTAS);
    if (!response.ok) throw new Error(`Error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching productos ventas:", error);
    throw error;
  }
}
