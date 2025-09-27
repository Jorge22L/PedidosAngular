import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ClienteDto } from '../../../models/cliente.model';
import { ClienteService } from '../../../services/cliente.service';
import { Router, RouterLink } from '@angular/router';


@Component({
  selector: 'pedido-cliente-listado',
  imports: [CommonModule, RouterLink],
  templateUrl: './listado.html',
  styleUrl: './listado.css'
})
export class Listado implements OnInit {
  clientes: ClienteDto[] = []
  cargando = true

  constructor(private clienteService: ClienteService, private router: Router){}

  ngOnInit(): void {
    this.cargarClientes()
  }

  cargarClientes(){
    this.cargando = true
    this.clienteService.getAll().subscribe({
      next: (data) => {
        this.clientes = data
        this.cargando = false
      },
      error: (err) => {
        console.error("Error al cargar clientes ", err)
        this.cargando = false
      }
    })
  }

  editarCliente(id: number){
    this.router.navigate(['/clientes/editar', id])
  }

  eliminarCliente(id: number){
    if(confirm("¿Estás seguro que deseas eliminar este cliente?")){
      this.clienteService.eliminarCliente(id).subscribe({
        next: () => {
          this.clientes = this.clientes.filter(c => c.clienteID !== id)
        },
        error: (err) => console.error("Error al eliminar cliente ", err)
      })
    }
  }
}
