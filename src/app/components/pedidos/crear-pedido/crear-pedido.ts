import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PedidoService } from '../../../services/pedido.service';
import { ClienteService } from '../../../services/cliente.service';
import { ProductoService } from '../../../services/producto.service';
import { CrearPedidoCommand, DetallePedidoCommand } from '../../../models/pedido.model';
import { ClienteDto } from '../../../models/cliente.model';
import { ProductoDto } from '../../../models/producto.model';

@Component({
  selector: 'app-crear-pedido',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './crear-pedido.html'
})
export class CrearPedido implements OnInit {
  formaPagoOptions = ['Contado', 'Crédito', 'Transferencia', 'Tarjeta'];
  estadoOptions = ['Pendiente', 'Completado', 'Cancelado'];

  form!: FormGroup;
  clientes: ClienteDto[] = [];
  productos: ProductoDto[] = [];
  cargandoClientes = true;
  cargandoProductos = true;

  constructor(
    private fb: FormBuilder,
    private pedidoService: PedidoService,
    private clienteService: ClienteService,
    private productoService: ProductoService,
    private router: Router
  ) {
    // 1) Inicializa el form primero
    this.form = this.fb.group({
      clienteId: [null as number | null, Validators.required],
      formaPago: ['Contado', Validators.required],
      estado: ['Pendiente', Validators.required],
      detalles: this.fb.array<FormGroup>([])
    });
  }

  ngOnInit(): void {
    // 2) Cargar datos maestros
    this.clienteService.getAll().subscribe({
      next: (data) => { this.clientes = data; this.cargandoClientes = false; },
      error: (err) => { console.error('Error cargando clientes', err); this.cargandoClientes = false; }
    });

    this.productoService.getProductos().subscribe({
      next: (data) => { this.productos = data; this.cargandoProductos = false; },
      error: (err) => { console.error('Error cargando productos', err); this.cargandoProductos = false; }
    });

    // 3) Agregar la primera fila de detalle
    this.agregarDetalle();
  }

  get detallesFA(): FormArray<FormGroup> {
    return this.form.get('detalles') as FormArray<FormGroup>;
  }

  nuevoDetalle(): FormGroup {
    return this.fb.group({
      productoId: [null, Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      precioUnitario: [0, [Validators.required, Validators.min(0)]],
      descuento: [0, [Validators.min(0)]],
      tieneIVA: [true]
    });
  }

  agregarDetalle(): void {
    this.detallesFA.push(this.nuevoDetalle());
  }

  quitarDetalle(i: number): void {
    if (this.detallesFA.length > 1) {
      this.detallesFA.removeAt(i);
    }
  }

  calcularSubTotalesVista(): { subTotal: number; iva: number; descuento: number; total: number } {
    if (!this.form) return { subTotal: 0, iva: 0, descuento: 0, total: 0 };
    const detalles = this.detallesFA.value as DetallePedidoCommand[];
    let sub = 0, iva = 0, desc = 0;
    for (const d of detalles) {
      const linea = (d.cantidad || 0) * (d.precioUnitario || 0);
      const descuentoLinea = d.descuento || 0;
      const subtotalLinea = linea - descuentoLinea;
      sub += subtotalLinea;
      if (d.tieneIVA) iva += subtotalLinea * 0.15;
      desc += descuentoLinea;
    }
    const total = sub + iva;
    return { subTotal: sub, iva, descuento: desc, total };
  }

  onChangeProducto(i: number): void {
  const fg = this.detallesFA.at(i) as FormGroup;

  // 1) Obtén el valor y conviértelo a number para asegurar match
  const raw = fg.get('productoId')?.value;
  const productoId = raw != null ? Number(raw) : null;
  if (!productoId) return;

  // 2) Busca el producto (asegúrate de comparar números)
  const prod = this.productos.find(p => Number(p.productoId) === productoId);
  if (!prod) return;

  // 3) Propagar precioUnitario
  // Usa el nombre real que trae tu API. Si tu DTO tiene "precioUnitario", usa eso:
  const precio = (prod as any).precioVenta ?? (prod as any).precioUnitario; // intenta precioVenta y si no, precioUnitario
  if (precio != null) {
    fg.get('precioUnitario')?.setValue(precio);
    fg.get('precioUnitario')?.markAsDirty();
    fg.get('precioUnitario')?.markAsTouched();
    fg.updateValueAndValidity({ onlySelf: true });
  }

  // 4) Propagar tieneIVA
  if ((prod as any).tieneIVA != null) {
    fg.get('tieneIVA')?.setValue(!!(prod as any).tieneIVA);
    fg.get('tieneIVA')?.markAsDirty();
    fg.get('tieneIVA')?.markAsTouched();
    fg.updateValueAndValidity({ onlySelf: true });
  }
}

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      alert('Por favor completa todos los campos requeridos');
      return;
    }
    const command: CrearPedidoCommand = this.form.value as CrearPedidoCommand;
    this.pedidoService.crearPedido(command).subscribe({
      next: () => {
        alert('Pedido creado correctamente');
        this.router.navigate(['/pedidos']);
      },
      error: (err) => {
        console.error('Error al crear pedido', err);
        alert('Error al crear el pedido');
      }
    });
  }
}