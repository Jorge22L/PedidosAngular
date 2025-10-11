import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PedidoDto } from '../../../models/pedido.model';
import { PedidoService } from '../../../services/pedido.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './pedidos.html'
})
export class Pedidos implements OnInit {
  pedidos: PedidoDto[] = [];
  cargando = true;

  // Filtros de ejemplo
  filtro = {
    startDate: '', // '2025-01-01'
    endDate: '',   // '2025-01-31'
    estado: ''     // 'Pendiente' | 'Completado' | 'Cancelado'
  };

  constructor(private pedidoService: PedidoService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando = true;
    this.pedidoService.getPedidos().subscribe({
      next: (data) => { this.pedidos = data; this.cargando = false; },
      error: (err) => { console.error('Error al cargar pedidos', err); this.cargando = false; }
    });
  }

  eliminar(id: number): void {
    if (!confirm('¿Eliminar este pedido?')) return;
    this.pedidoService.eliminarPedido(id).subscribe({
      next: () => this.pedidos = this.pedidos.filter(p => p.pedidoId !== id),
      error: err => console.error('Error al eliminar pedido', err)
    });
  }

  descargarGeneralPDF(): void {
    this.pedidoService.descargarReportePedidos({
      startDate: this.filtro.startDate || undefined,
      endDate: this.filtro.endDate || undefined,
      estado: this.filtro.estado || undefined,
      format: 'pdf'
    }).subscribe({
      next: (blob) => descargarBlob(blob, 'reporte_pedidos.pdf'),
      error: (err) => console.error('Error descargando reporte PDF', err)
    });
  }

  descargarGeneralExcel(): void {
    this.pedidoService.descargarReportePedidos({
      startDate: this.filtro.startDate || undefined,
      endDate: this.filtro.endDate || undefined,
      estado: this.filtro.estado || undefined,
      format: 'xlsx'
    }).subscribe({
      next: (blob) => descargarBlob(blob, 'reporte_pedidos.xlsx'),
      error: (err) => console.error('Error descargando reporte Excel', err)
    });
  }

  descargarPedidoDetallado(id: number): void {
    this.pedidoService.descargarReportePedidoDetallado(id).subscribe({
      next: (blob) => descargarBlob(blob, `pedido_${id}.pdf`),
      error: (err) => console.error(`Error descargando reporte del pedido ${id}`, err)
    });
  }
}

export function descargarBlob(blob: Blob, fileName: string) {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  window.URL.revokeObjectURL(url);
}