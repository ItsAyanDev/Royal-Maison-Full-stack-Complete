export interface LoginPayload {
    email: string,
    password: string
}

export interface AdminUser {
    id: string,
    name: string,
    email: string,
    role: string
}

export interface LoginResponse {
    message?: string,
    success?: string,
    admin?: AdminUser
}