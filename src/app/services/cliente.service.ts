import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';
import { ActualizarClienteCommand, Cliente, ClienteDto, CrearClienteCommand } from '../models/cliente.model';

@Injectable({providedIn: 'root'})
export class ClienteService {
    private readonly API_URL = 'http://localhost:7106/api/Clientes'

    constructor(private http: HttpClient, private auth: AuthService) { }

    getAll(): Observable<ClienteDto[]> {
        return this.http.get<ClienteDto[]>(this.API_URL)
    }

    getById(id: number): Observable<ClienteDto> {
        return this.http.get<ClienteDto>(`${this.API_URL}/${id}`)
    }

    crearCliente(command: CrearClienteCommand): Observable<Cliente>{
        return this.http.post<Cliente>(this.API_URL, command)
    }

    actualizarCliente(id: number, command: ActualizarClienteCommand): Observable<boolean>{
        return this.http.put<boolean>(`${this.API_URL}/${id}`, command)
    }

    eliminarCliente(id: number): Observable<boolean>{
        return this.http.delete<boolean>(`${this.API_URL}/${id}`)
    }
    
}