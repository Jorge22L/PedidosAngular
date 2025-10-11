import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/loginComponent';
import { ProductosComponent } from './components/productos-component/productos-component';
import { Listado } from './components/clientes/listado/listado';
import { CrearCliente } from './components/clientes/crear-cliente/crear-cliente';
import { EditarCliente } from './components/clientes/editar-cliente/editar-cliente';
import { CrearProducto } from './components/productos-component/crear-producto/crear-producto';
import { EditarProducto } from './components/productos-component/editar-producto/editar-producto';
import { Pedidos } from './components/pedidos/pedidos/pedidos';
import { CrearPedido } from './components/pedidos/crear-pedido/crear-pedido';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'productos', component: ProductosComponent },
    { path: 'clientes', component: Listado },
    { path: 'clientes/crear', component: CrearCliente },
    { path: 'clientes/editar/:id', component: EditarCliente },
    { path: 'productos/crear', component: CrearProducto },
    { path: 'productos/editar/:id', component: EditarProducto },
    { path: 'pedidos', component: Pedidos },
    { path: 'pedidos/crear', component: CrearPedido },
    
];
