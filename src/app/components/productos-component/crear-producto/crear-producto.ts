import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductoService } from '../../../services/producto.service';
import { Router } from '@angular/router';
import { CrearProductoCommand } from '../../../models/producto.model';

@Component({
  selector: 'pedidos-crear-producto',
  imports: [ReactiveFormsModule],
  templateUrl: './crear-producto.html',
  styleUrl: './crear-producto.css'
})
export class CrearProducto {
  form: FormGroup

  constructor(private fb: FormBuilder, private producto: ProductoService, private router: Router)
  {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      codigo: ['', Validators.required],
      precioVenta: ['', Validators.required],
      existencias: ['', Validators.required],
      tieneIVA: [false]
    })
  }

  onSubmit() {
    if(this.form.invalid) return
    const command = this.form.value as CrearProductoCommand
    this.producto.crearProducto(command).subscribe({
      next: () => this.router.navigate(['/productos']),
      error: err => console.error("Error al crear el producto", err)
    })
  }
}
