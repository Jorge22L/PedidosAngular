// Detalle DTO que devuelve la API
export interface DetallePedidoDto {
  detalleId: number;
  productoId: number;
  productoNombre: string;
  productoCodigo?: string | null;
  cantidad: number;
  precioUnitario: number;
  descuento: number;
  tieneIVA: boolean;
  subtotalLinea: number;
  iva: number;
}

// Pedido DTO que devuelve la API
export interface PedidoDto {
  pedidoId: number;
  clienteId: number;
  clienteNombre: string;
  fecha: string;
  subTotal: number;
  iva: number;
  descuento: number;
  total: number;
  formaPago: string;
  estado: string;
  detalles: DetallePedidoDto[];
}

// Commands que consume la API
export interface DetallePedidoCommand {
  productoId: number;
  cantidad: number;
  precioUnitario: number;
  descuento?: number | null;
  tieneIVA: boolean;
}

export interface CrearPedidoCommand {
  clienteId: number;
  formaPago: string;
  estado: string;
  detalles: DetallePedidoCommand[];
}

export interface ActualizarPedidoCommand {
  clienteId: number;
  fecha?: string | null;
  descuento?: number | null;
  formaPago?: string | null;
  estado?: string | null;
  detalles?: DetallePedidoCommand[] | null;
}