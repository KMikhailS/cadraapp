import axios, { AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';

const API_URL = import.meta.env.VITE_APP_API_URL || 'http://localhost:8080';

class ApiService {
    private axiosInstance: AxiosInstance;
    private isRefreshing = false;
    private failedQueue: Array<{
        resolve: (token: string) => void;
        reject: (error: any) => void;
    }> = [];

    constructor() {
        this.axiosInstance = axios.create({
            baseURL: API_URL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        this.setupInterceptors();
    }

    /**
     * Обновляет токен через refresh token
     */
    private async refreshAccessToken(): Promise<string | null> {
        if (this.isRefreshing) {
            // Если уже идет процесс обновления, добавляем запрос в очередь
            return new Promise((resolve, reject) => {
                this.failedQueue.push({ resolve, reject });
            });
        }

        this.isRefreshing = true;
        const refreshToken = localStorage.getItem('refresh_token');

        if (!refreshToken) {
            this.isRefreshing = false;
            return null;
        }

        try {
            console.log('Refreshing access token...');
            const response = await this.axiosInstance.post('/auth/refresh', {
                refreshToken
            });

            const { accessToken, refreshToken: newRefreshToken } = response.data;

            localStorage.setItem('access_token', accessToken);
            if (newRefreshToken) {
                localStorage.setItem('refresh_token', newRefreshToken);
            }

            console.log('Token refreshed successfully');
            this.processQueue(accessToken, null);
            return accessToken;

        } catch (error) {
            console.error('Failed to refresh token:', error);
            this.processQueue(null, error);
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            return null;
        } finally {
            this.isRefreshing = false;
        }
    }

    private setupInterceptors(): void {
        // Request interceptor - добавляем токен к запросам
        this.axiosInstance.interceptors.request.use(
            (config: InternalAxiosRequestConfig) => {
                const token = localStorage.getItem('access_token');

                // Не добавляем токен для публичных endpoints
                if (token && !config.url?.includes('/oauth2/') && !config.url?.includes('/login/')) {
                    config.headers.Authorization = `Bearer ${token}`;
                }

                return config;
            },
            (error: AxiosError) => Promise.reject(error)
        );

        // Response interceptor - обрабатываем 401 и обновляем токен
        this.axiosInstance.interceptors.response.use(
            (response) => response,
            async (error: AxiosError) => {
                const originalRequest = error.config as InternalAxiosRequestConfig & {
                    _retry?: boolean;
                };

                // Если 401 и это не запрос на refresh и мы еще не пытались повторить
                if ((error.response?.status === 401 || error.response?.status === 500) &&
                    !originalRequest._retry &&
                    !originalRequest.url?.includes('/auth/refresh')) {

                    originalRequest._retry = true;

                    console.log('Received 401, attempting token refresh...');
                    const newToken = await this.refreshAccessToken();

                    if (newToken) {
                        // Успешно обновили токен - повторяем исходный запрос
                        console.log('Retrying original request with new token');
                        originalRequest.headers.Authorization = `Bearer ${newToken}`;
                        return this.axiosInstance(originalRequest);
                    } else {
                        // Не удалось обновить токен - редирект на главную
                        console.log('Refresh failed, redirecting to home');
                        window.location.href = '/';
                        return Promise.reject(error);
                    }
                }

                return Promise.reject(error);
            }
        );
    }

    private processQueue(token: string | null, error: any): void {
        this.failedQueue.forEach((prom) => {
            if (error) {
                prom.reject(error);
            } else if (token) {
                prom.resolve(token);
            }
        });

        this.failedQueue = [];
    }

    get instance(): AxiosInstance {
        return this.axiosInstance;
    }
}

export const api = new ApiService().instance;
export default api;
