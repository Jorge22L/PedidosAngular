import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductoService } from '../../../services/producto.service';
import { ActualizarProductoCommand, Producto } from '../../../models/producto.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'pedidos-editar-producto',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './editar-producto.html',
  styleUrl: './editar-producto.css'
})
export class EditarProducto implements OnInit {
  productoId!: number
  cargando: boolean = true
  form: FormGroup

  constructor(
    private fb: FormBuilder, 
    private route: ActivatedRoute, 
    private router: Router,
    private producto: ProductoService
  ){
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      codigo: ['', Validators.required],
      precioVenta: ['', Validators.required],
      existencias: ['', Validators.required],
      tieneIVA: [false]
    })

    
  }
  ngOnInit(): void {
    this.productoId = Number(this.route.snapshot.paramMap.get('id'))
    this.cargarProducto()
  }

  cargarProducto(){
    this.producto.getProductoById(this.productoId).subscribe({
      next: (producto: Producto) => {
        this.form.patchValue({
          nombre: producto.nombre,
          codigo: producto.codigo,
          precioVenta: producto.precioVenta,
          existencias: producto.existencias,
          tieneIVA: producto.tieneIVA
        })
        this.cargando = false
      },
      error: (err) => {
        console.error("Error al cargar el producto", err)
        this.cargando = false
      }
    })
  }

  onSubmit(): void{
    if(this.form.invalid){
      alert('Por favor completa todos los campos requeridos')
      return
    }
    const command : ActualizarProductoCommand = {
      nombre: this.form.value.nombre!,
      codigo: this.form.value.codigo!,
      precioVenta: this.form.value.precioVenta!,
      existencias: this.form.value.existencias!,
      tieneIVA: this.form.value.tieneIVA!
    }
    this.producto.actualizarProducto(this.productoId, command).subscribe({
      next: () => {
        alert('Producto actualizado correctamente')
        this.router.navigate(['/productos'])
      },
      error: (err) => {
        console.error("Error al actualizar el producto", err)
        alert('Error al actualizar el producto')
      }
    })
  }

}
