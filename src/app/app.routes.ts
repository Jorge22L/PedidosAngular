import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/loginComponent';
import { ProductosComponent } from './components/productos-component/productos-component';
import { Listado } from './components/clientes/listado/listado';
import { CrearCliente } from './components/clientes/crear-cliente/crear-cliente';
import { EditarCliente } from './components/clientes/editar-cliente/editar-cliente';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'productos', component: ProductosComponent },
    { path: 'clientes', component: Listado },
    { path: 'clientes/crear', component: CrearCliente },
    { path: 'clientes/editar/:id', component: EditarCliente }
    
];
