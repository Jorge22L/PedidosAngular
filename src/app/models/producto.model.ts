export interface Producto {
  productoId: number;
  codigo: number;
  nombre: string;
  precioVenta: number;
  existencias: number;
  tieneIVA: boolean;
}

export interface ProductoDto {
  productoId: number;
  codigo: number;
  nombre: string;
  precioVenta: number;
  existencias: number;
  tieneIVA: boolean;
}

export interface CrearProductoCommand{
  codigo: number;
  nombre: string;
  precioVenta: number;
  existencias: number;
  tieneIVA: boolean;
}

export interface ActualizarProductoCommand{
  codigo: number;
  nombre: string;
  precioVenta: number;
  existencias: number;
  tieneIVA: boolean;
}
