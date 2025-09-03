export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    middleName?: string;
    roles?: string[];
    hhUserId?: string;
    internalUserId?: number;
}

export interface AuthTokens {
    accessToken: string;
    refreshToken?: string;
    expiresIn?: number;
}

export interface DecodedToken {
    sub: string;
    email: string;
    firstName: string;
    lastName: string;
    registrationId: string;
    authorities: string[];
    exp: number;
    iat: number;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}

export interface ApiError {
    message: string;
    status?: number;
    code?: string;
}