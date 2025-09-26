import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { LoginDto, LoginResponse, RegisterDto, RegisterResponse } from '../models/login.model';

@Injectable({providedIn: 'root'})
export class AuthService  {
    private readonly API_URL = "http://localhost:7106/api"
    private readonly TOKEN_KEY = "auth_token"

    private isAuthtenticatedSubject = new BehaviorSubject<boolean>(this.hasToken())

    public isAuthenticated$ = this.isAuthtenticatedSubject.asObservable()

    constructor(private http: HttpClient) { }

    login(loginData: LoginDto): Observable<LoginResponse>{
        return this.http.post<LoginResponse>(`${this.API_URL}/Usuarios/Login`, loginData)
        .pipe(
            tap(response => {
                if(response.token){
                    this.setToken(response.token)
                    this.isAuthtenticatedSubject.next(true)
                }
            })
        )
    }

    register(registerData: RegisterDto): Observable<RegisterResponse>{
        return this.http.post<RegisterResponse>(`${this.API_URL}/Usuarios/Register`, registerData)
    }

    logout(): void{
        localStorage.removeItem(this.TOKEN_KEY)
        this.isAuthtenticatedSubject.next(false)
    }

    private setToken(token: string): void{
        localStorage.setItem(this.TOKEN_KEY, token)
    }

    getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY)
    }

    private hasToken(): boolean {
        return !!this.getToken()
    }

    // Intercerptor helper
    getAuthHeaders(): HttpHeaders {
        const token = this.getToken()
        return new HttpHeaders({
            'Authorization': token ? `Bearer ${token}` : '',
            'Content-Type' : "application/json"
        })
    }
    
}