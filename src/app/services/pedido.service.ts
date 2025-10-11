import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PedidoDto, CrearPedidoCommand, ActualizarPedidoCommand } from '../models/pedido.model';

@Injectable({ providedIn: 'root' })
export class PedidoService {
  private readonly API_URL = 'https://localhost:7106/api/Pedidos';

  constructor(private http: HttpClient) {}

  getPedidos(): Observable<PedidoDto[]> {
    return this.http.get<PedidoDto[]>(this.API_URL);
  }

  getPedidoById(id: number): Observable<PedidoDto> {
    return this.http.get<PedidoDto>(`${this.API_URL}/${id}`);
  }

  crearPedido(command: CrearPedidoCommand): Observable<PedidoDto> {
    return this.http.post<PedidoDto>(this.API_URL, command);
  }

  actualizarPedido(id: number, command: ActualizarPedidoCommand): Observable<PedidoDto> {
    return this.http.put<PedidoDto>(`${this.API_URL}/${id}`, command);
  }

  eliminarPedido(id: number): Observable<{ mensaje: string }> {
    return this.http.delete<{ mensaje: string }>(`${this.API_URL}/${id}`);
  }
}