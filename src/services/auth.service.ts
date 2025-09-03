import { api } from './api';
import type {User, AuthTokens, DecodedToken} from '../types/auth.types';

const TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';
const USER_KEY = 'user';
const API_URL = import.meta.env.VITE_APP_API_URL || 'http://localhost:8080';

export class AuthService {

    // OAuth2 login - редирект на backend
    static loginWithHH(): void {
        // Сохраняем текущий URL для возврата после логина
        // const returnUrl = window.location.pathname;
        // sessionStorage.setItem('oauth_return_url', returnUrl);

        // Редирект на Spring Boot OAuth2 endpoint
        // window.location.href = `${import.meta.env.VITE_APP_API_URL}/oauth2/authorization/hh`;
        const hhRedirectUrl = `${API_URL}/oauth2/authorization/hh`;
        console.log("HH_REDIRECT_URL " + hhRedirectUrl)
        window.location.href = hhRedirectUrl;
    }

    // // Обработка OAuth2 callback с JWT токенами
    // static handleOAuth2Callback(): boolean {
    //     // Добавим детальное логирование для отладки
    //     console.log("Current URL:", window.location.href);
    //     console.log("Search string:", window.location.search);
    //
    //     const urlParams = new URLSearchParams(window.location.search);
    //     console.log("URL params entries:", Array.from(urlParams.entries()));
    //     const accessToken = urlParams.get('token');
    //     const refreshToken = urlParams.get('refreshToken');
    //     const error = urlParams.get('error');
    //
    //     if (error) {
    //         console.error('OAuth2 error:', error);
    //         return false;
    //     }
    //
    //     if (accessToken) {
    //         // Сохраняем токены
    //         this.setTokens({
    //             accessToken,
    //             refreshToken: refreshToken || undefined
    //         });
    //
    //         // Очищаем URL от параметров
    //         const returnUrl = sessionStorage.getItem('oauth_return_url') || '/dashboard';
    //         sessionStorage.removeItem('oauth_return_url');
    //
    //         window.history.replaceState({}, document.title, returnUrl);
    //
    //         return true;
    //     }
    //
    //     return false;
    // }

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
        console.log("TOKEN exists:", !!token);
        if (!token) return null;

        try {
            const decoded = this.decodeToken(token);
            console.log("DECODED:", JSON.stringify(decoded));
            if (!decoded) return null;

            const user = {
                id: decoded.sub,
                email: decoded.email,
                firstName: decoded.firstName,
                lastName: decoded.lastName,
                roles: decoded.authorities || []
            };
            
            console.log("USER from token:", JSON.stringify(user));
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

        const response = await api.post<AuthTokens>('/api/auth/refresh', {
            refreshToken
        });

        this.setTokens(response.data);
        return response.data.accessToken;
    }

    // Получение актуальной информации о пользователе с сервера
    static async fetchCurrentUser(): Promise<User> {
        console.log("FETCH CURRENT USER")
        const response = await api.get('/api/user/profile');
        const serverUser = response.data;
        console.log("Server user:", JSON.stringify(serverUser));

        // Transform server response to match User interface
        const user: User = {
            id: serverUser.attributes?.internalUserId || serverUser.name,
            email: serverUser.attributes?.email || '',
            firstName: serverUser.attributes?.first_name || '',
            lastName: serverUser.attributes?.last_name || '',
            roles: serverUser.authorities?.map((auth: any) => auth.authority) || [],
            hhUserId: serverUser.attributes?.id,
            internalUserId: serverUser.attributes?.internalUserId
        };

        console.log("Transformed user:", JSON.stringify(user));
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        return user;
    }

    static logout(): void {
        this.removeTokens();
        // Опционально: вызов logout на сервере
        api.post('/api/auth/logout').catch(console.error);
        window.location.href = '/login';
    }
}