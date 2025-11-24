export interface User {
    id: string;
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
    // user: User | null;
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
    selectedTariff: SelectedTariff | null;
    resumes: Resume[];
    showOnboarding: boolean | null;
    isAnyTariffSelected: boolean | null;
    message: string | null | undefined;
}

export interface Resume {
    id: string;
    title: string;
    settings: ResumeSettings | null
    vacanciesToApply: number | null | undefined;
}

export interface ResumeSettings {
    text: string | null | undefined;
    salary: string | null | undefined;
    currency: string | null | undefined;
    experience: string | null | undefined;
    employment: string | null | undefined;
}

export interface SelectedTariff {
    isActive: boolean;
    title: string;
    maxResponses: number;
    spentResponses: number;
    availableVacanciesForToday: number;
}

export interface Tariff {
    id: string;
    name: string;
    price: string;
    color: string;
    maxResponses: string;
    description: string;
    features: string[];
}

export interface NegotiationsStats {
    total: number;
    notResponded: number;
    discards: number;
    invites: number;
}

export interface PaymentResponse {
    id: string;
    status: string;
    description: string;
    confirmation: Confirmation;
}

export interface Confirmation {
    confirmation_url: string;
}