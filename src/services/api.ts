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

    private setupInterceptors(): void {
        // Request interceptor - добавляем токен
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

        // Response interceptor - обновляем токен при 401
        this.axiosInstance.interceptors.response.use(
            (response) => response,
            async (error: AxiosError) => {
                const originalRequest = error.config as InternalAxiosRequestConfig & {
                    _retry?: boolean;
                };

                // Если 401 и это не запрос на refresh
                console.log("RESPONSE STATUS " + error.response?.status)
                if (error.response?.status === 401 &&
                    !originalRequest._retry &&
                    !originalRequest.url?.includes('/auth/refresh')) {

                    if (this.isRefreshing) {
                        // Если уже обновляем токен, ждем
                        return new Promise((resolve, reject) => {
                            this.failedQueue.push({ resolve, reject });
                        })
                            .then((token) => {
                                originalRequest.headers.Authorization = `Bearer ${token}`;
                                return this.axiosInstance(originalRequest);
                            })
                            .catch((err) => Promise.reject(err));
                    }

                    originalRequest._retry = true;
                    this.isRefreshing = true;

                    const refreshToken = localStorage.getItem('refresh_token');

                    if (!refreshToken) {
                        this.processQueue(null, error);
                        window.location.href = '/';
                        return Promise.reject(error);
                    }

                    try {
                        const response = await this.axiosInstance.post('/auth/refresh', {
                            refreshToken
                        });

                        const { accessToken, refreshToken: newRefreshToken } = response.data;

                        localStorage.setItem('access_token', accessToken);
                        if (newRefreshToken) {
                            localStorage.setItem('refresh_token', newRefreshToken);
                        }

                        this.processQueue(accessToken, null);

                        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                        return this.axiosInstance(originalRequest);

                    } catch (refreshError) {
                        this.processQueue(null, refreshError);
                        localStorage.removeItem('access_token');
                        localStorage.removeItem('refresh_token');
                        window.location.href = '/';
                        return Promise.reject(refreshError);
                    } finally {
                        this.isRefreshing = false;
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