import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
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

  descargarReportePedidos(params: { startDate?: string; endDate?: string; estado?: string; format?: 'pdf' | 'xlsx' | 'csv' | string } = {}): Observable<Blob> {
    let httpParams = new HttpParams();
    if (params.startDate) httpParams = httpParams.set('startDate', params.startDate);
    if (params.endDate)   httpParams = httpParams.set('endDate', params.endDate);
    if (params.estado)    httpParams = httpParams.set('estado', params.estado);
    httpParams = httpParams.set('format', params.format ?? 'pdf');

    return this.http.get(`${this.API_URL}/reporte`, {
      params: httpParams,
      responseType: 'blob'
    });
  }

  // GET api/Pedidos/{id}/reporte (PDF de un pedido)
  descargarReportePedidoDetallado(id: number): Observable<Blob> {
    return this.http.get(`${this.API_URL}/${id}/reporte`, { responseType: 'blob' });
  }

  // POST api/Pedidos/reporte (con body ReportRequest)
  descargarReportePersonalizado(body: {
    startDate?: string | null;
    endDate?: string | null;
    estado?: string | null;
    format?: 'pdf' | 'xlsx' | 'csv' | string;
    // otros campos que soporte ReportRequest, el backend forzará ReportType="pedidos"
  }): Observable<Blob> {
    return this.http.post(`${this.API_URL}/reporte`, body, { responseType: 'blob' });
  }
}