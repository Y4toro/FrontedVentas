export interface Cliente {
  ci: string;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  correos: [
    {
      correoElectronico: string;
    }
  ];
}

export interface ClientePost {
  IdCliente?: number;
  Ci: string;
  Nombre: string;
  ApellidoPaterno: string;
  ApellidoMaterno: string;
  Correos: [{ correoElectronico: string }];
}

export interface CorreoPost {
  idCorreo?: number;
  idCliente?: number;
  correoElectronico: string;
  estado?: string;
}

export interface Producto {
  codigo: string;
  nombre: string;
  precio: number;
  fechaVencimiento: string;
}

// Interfaces para las APIs externas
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

export interface Promocion {
  codigoPromocion: string;
  nombrePromocion: string;
  descuento: number;
  descripcion: string;
  fechaInicio: string;
  fechaFin: string;
}
