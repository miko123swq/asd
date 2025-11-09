export interface User {
    id?: number;
    username: string;
    email: string;
    name?: string;
    role?: 'user' | 'admin';
}

export interface AuthResponse {
    accessToken: string;
    user: User;
}
