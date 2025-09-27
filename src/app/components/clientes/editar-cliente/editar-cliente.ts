import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClienteService } from '../../../services/cliente.service';
import { ActualizarClienteCommand } from '../../../models/cliente.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'pedidos-editar-cliente',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './editar-cliente.html',
  styleUrl: './editar-cliente.css'
})
export class EditarCliente implements OnInit {
  clienteId!: number
  form: FormGroup

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private cliente: ClienteService,
    private router: Router
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      cedula: ['', Validators.required],
      telefono: [''],
      direccion: [''],
      esConsumidorFinal: [false]
    })
  }

  ngOnInit(): void {
    this.clienteId = Number(this.route.snapshot.paramMap.get('id'))
    this.cliente.getById(this.clienteId).subscribe(cliente => {
      this.form.patchValue(cliente)
    })
  }

  onSubmit() {
    if(this.form.invalid) return

    const command: ActualizarClienteCommand = this.form.value as ActualizarClienteCommand
    this.cliente.actualizarCliente(this.clienteId, command).subscribe(() => {
      this.router.navigate(['/clientes'])
    })
  }
}
