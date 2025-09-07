import { api } from './api';
import axios from 'axios';
import type {User, AuthTokens, DecodedToken, Tariff} from '../types/auth.types';

const TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';
const USER_KEY = 'user';
const API_URL = import.meta.env.VITE_APP_API_URL || 'http://localhost:8080';
// const OAUTH_URL = import.meta.env.VITE_APP_OAUTH_URL|| 'http://localhost:8080';

export class AuthService {

    // OAuth2 login - редирект на backend
    static loginWithHH(): void {
        const hhRedirectUrl = `${API_URL}/oauth2/authorization/hh`;
        console.log("HH_REDIRECT_URL " + hhRedirectUrl)
        window.location.href = hhRedirectUrl;
    }

    static setTokens(tokens: AuthTokens): void {
        localStorage.setItem(TOKEN_KEY, tokens.accessToken);
        if (tokens.refreshToken) {
            localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
        }

        // Устанавливаем токен для всех будущих запросов
        api.defaults.headers.common['Authorization'] = `Bearer ${tokens.accessToken}`;
    }

    static getAccessToken(): string | null {
        return localStorage.getItem(TOKEN_KEY);
    }

    static getRefreshToken(): string | null {
        return localStorage.getItem(REFRESH_TOKEN_KEY);
    }

    static removeTokens(): void {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(REFRESH_TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        delete api.defaults.headers.common['Authorization'];
    }

    // Декодируем JWT для получения данных пользователя
    static getUserFromToken(): User | null {
        const token = this.getAccessToken();
        if (!token) return null;

        try {
            const decoded = this.decodeToken(token);
            if (!decoded) return null;

            const user = {
                id: decoded.sub,
                email: decoded.email,
                phone: decoded.phone,
                firstName: decoded.firstName,
                lastName: decoded.lastName,
                roles: decoded.authorities || []
            };
            
            return user;
        } catch (error) {
            console.error('Failed to decode token:', error);
            return null;
        }
    }

    static decodeToken(token: string): DecodedToken | null {
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(
                atob(base64)
                    .split('')
                    .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                    .join('')
            );
            return JSON.parse(jsonPayload);
        } catch {
            return null;
        }
    }

    static isTokenExpired(token: string): boolean {
        const decoded = this.decodeToken(token);
        if (!decoded || !decoded.exp) return true;

        const currentTime = Date.now() / 1000;
        return decoded.exp < currentTime;
    }

    static isAuthenticated(): boolean {
        const token = this.getAccessToken();
        if (!token) return false;
        return !this.isTokenExpired(token);
    }

    // Обновление токена
    static async refreshToken(): Promise<string> {
        const refreshToken = this.getRefreshToken();
        if (!refreshToken) {
            throw new Error('No refresh token available');
        }

        const response = await api.post<AuthTokens>('/auth/refresh', {
            refreshToken
        });

        this.setTokens(response.data);
        return response.data.accessToken;
    }

    static async fetchActiveTariffs(): Promise<Tariff[]> {
        // Use plain axios to avoid auth interceptors
        const response = await axios.get(`${API_URL}/tariffs/active`, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        const tariffs = response.data;

        return tariffs.map((tariff: Tariff) => ({
            id: tariff.id.toString(),
            name: tariff.name,
            price: tariff.price.toString(),
            color: tariff.color,
            maxResponses: tariff.maxResponses.toString(),
            description: tariff.description,
            features: tariff.features || []
        }));
    }

    // Получение актуальной информации о пользователе с сервера
    static async fetchCurrentUser(): Promise<User> {
        const response = await api.get('/user/profile');
        const serverUser = response.data;

        // Transform server response to match User interface
        const user: User = {
            id: serverUser.attributes?.id,
            email: serverUser.attributes?.email || '',
            phone: serverUser.attributes?.phone || '',
            firstName: serverUser.attributes?.first_name || '',
            lastName: serverUser.attributes?.last_name || '',
            roles: serverUser.authorities?.map((auth: any) => auth.authority) || [],
        };

        localStorage.setItem(USER_KEY, JSON.stringify(user));
        return user;
    }

    static logout(): void {
        this.removeTokens();
        // Опционально: вызов logout на сервере
        // api.post('/api/auth/logout').catch(console.error);
        window.location.href = '/';
    }
}