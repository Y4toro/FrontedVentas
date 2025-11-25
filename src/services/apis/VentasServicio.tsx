export interface DetalleProductoVenta {
  codigoProducto: string;
  nombreProducto: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
  total: number;
}

export interface Venta {
  codigoVenta: number;
  codigoPedido: string;
  fecha: string;
  montoTotal: number;
  detallesVenta: DetalleProductoVenta[];
}

const URL = "https://ventas-production-06b1.up.railway.app/api/Ventas";

export async function getVentas(): Promise<Venta[]> {
  try {
    const response = await fetch(URL);
    if (!response.ok) throw new Error(`Error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching ventas:", error);
    throw error;
  }
}
