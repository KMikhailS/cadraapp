export interface User {
    id: string;
    email: string;
    phone: string;
    firstName: string;
    lastName: string;
    middleName?: string;
    roles?: string[];
}

export interface AuthTokens {
    accessToken: string;
    refreshToken?: string;
    expiresIn?: number;
}

export interface DecodedToken {
    sub: string;
    email: string;
    phone: string;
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

export interface UserInfo {
    id: string;
    phone: string;
    email: string;
    firstName: string;
    lastName: string;
    middleName: string;
    selectedTariff: SelectedTariff;
    resumes: Resume[];
}

export interface Resume {
    id: string;
    title: string;
    vacanciesToApply: number;
}

export interface SelectedTariff {
    isActive: boolean;
    title: string;
    maxResponses: number;
    spentResponses: number;
}