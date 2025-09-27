import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClienteService } from '../../../services/cliente.service';
import { Router } from '@angular/router';
import { CrearClienteCommand } from '../../../models/cliente.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'pedidos-crear-cliente',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './crear-cliente.html',
  styleUrl: './crear-cliente.css'
})
export class CrearCliente {
  form: FormGroup

  constructor(private fb: FormBuilder, private cliente: ClienteService, private router: Router) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      cedula: ['', Validators.required],
      telefono: [''],
      direccion: [''],
      esConsumidorFinal: [false]
    })
  }

  onSubmit(){
    if(this.form.invalid) return

    const command: CrearClienteCommand = this.form.value as CrearClienteCommand
    this.cliente.crearCliente(command).subscribe( () => {
      this.router.navigate(['/clientes'])
    })
  }
}
