import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductoDto } from '../../models/producto.model';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-productos-component',
  imports: [CommonModule, RouterLink],
  templateUrl: './productos-component.html',
  styleUrl: './productos-component.css'
})
export class ProductosComponent implements OnInit{
  productos: ProductoDto[] = [];
  cargando = true;

  constructor(private productoService: ProductoService){}

  ngOnInit(): void {
    this.cargar()
  }

  cargar(){
    this.cargando = true;
    this.productoService.getProductos().subscribe({
      next: (data) => {
        this.productos = data
        this.cargando = false
      },
      error: (err) => {
        console.error(`Error al cargar productos ${err}`)
        this.cargando = false
      }
    })
  }

  eliminar(id: number){
    if(!confirm('¿Estás seguro que deseas eliminar este producto?')) return

    this.productoService.eliminarProducto(id).subscribe({
      next: () => this.productos = this.productos.filter(p => p.productoId !== id),
      error: err => console.error('Error al eliminar ', err)
    })
  }
}
