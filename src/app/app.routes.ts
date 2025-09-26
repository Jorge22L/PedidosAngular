import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/loginComponent';
import { ProductosComponent } from './components/productos-component/productos-component';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'productos', component: ProductosComponent }
];
