// Basado en Domain.Entities.Cliente
export interface Cliente {
  clienteID: number;
  nombre: string;
  cedula: string;
  telefono: string;
  direccion: string;
  esConsumidorFinal: boolean;
}

// Basado en Application.Clientes.Queries.ClienteDto
export interface ClienteDto {
  clienteID: number;
  nombre: string;
  cedula: string;
  telefono: string;
  direccion: string;
  esConsumidorFinal: boolean;
}

// Basado en Application.Clientes.Commands.CrearClienteCommand
export interface CrearClienteCommand {
  nombre: string;
  cedula: string;
  telefono: string;
  direccion: string;
  esConsumidorFinal: boolean;
}

// Basado en Application.Clientes.Commands.ActualizarClienteCommand
export interface ActualizarClienteCommand {
  nombre: string;
  cedula: string;
  telefono: string;
  direccion: string;
  esConsumidorFinal: boolean;
}