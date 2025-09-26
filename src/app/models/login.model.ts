export interface LoginDto {
    email: string;
    password: string;
}

export interface LoginResponse {
    success: boolean;
    token: string;
    errors?: string[];
}

export interface RegisterDto {
    nombreCompleto: string;
    email: string;
    password: string;
}

export interface RegisterResponse{
    success: boolean;
    errors?: string[];
}