import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PedidoDto } from '../../../models/pedido.model';
import { PedidoService } from '../../../services/pedido.service';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './pedidos.html'
})
export class Pedidos implements OnInit {
  pedidos: PedidoDto[] = [];
  cargando = true;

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
}