import {api} from './api';
import type {AuthTokens, DecodedToken, User} from '../types/auth.types';


const TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';
const API_URL = import.meta.env.VITE_APP_API_URL || 'http://localhost:8080';

export class AuthService {

    static loginWithHH(): string {
        const isAuth = this.isAuthenticated();
        if (isAuth) {
            return ""
        } else {
            return `${API_URL}/oauth2/authorization/hh`
        }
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
        delete api.defaults.headers.common['Authorization'];
    }

    static getUserFromToken(): User | null {
        const token = this.getAccessToken();
        if (!token) return null;

        try {
            const decoded = this.decodeToken(token);
            if (!decoded) return null;

            const user = {
                id: decoded.sub,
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

    static logout(): void {
        this.removeTokens();
        // Опционально: вызов logout на сервере
        // api.post('/api/auth/logout').catch(console.error);
        window.location.href = '/';
    }
}