import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ActualizarProductoCommand, CrearProductoCommand, Producto, ProductoDto } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private readonly API_URL='https://localhost:7106/api/Productos'

  constructor(private http: HttpClient){}

  getProductos(): Observable<ProductoDto[]>{
    return this.http.get<ProductoDto[]>(this.API_URL)
  }

  getProductoById(id: number): Observable<Producto>{
    return this.http.get<Producto>(`${this.API_URL}/${id}`)
  }

  crearProducto(command: CrearProductoCommand): Observable<Producto>{
    return this.http.post<Producto>(this.API_URL, command)
  }

  actualizarProducto(id: number, command: ActualizarProductoCommand) : Observable<boolean>{
    return this.http.put<boolean>(`${this.API_URL}/${id}`, command)
  }

  eliminarProducto(id: number): Observable<boolean>
  {
    return this.http.delete<boolean>(`${this.API_URL}/${id}`)
  }

}
