import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type {AuthState} from '../types/auth.types';
import { AuthService } from '../services/auth.service';
// import { useLocation } from 'react-router';

interface AuthContextType extends AuthState {
    login: () => void;
    logout: () => void;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // const navigate = useNavigate();
    // const location = useLocation();
    const [state, setState] = useState<AuthState>({
        user: null,
        isAuthenticated: false,
        isLoading: true,
        error: null,
    });

    // Инициализация при загрузке
    useEffect(() => {
        initializeAuth();
    }, []);

    const initializeAuth = async () => {
        console.log('Starting auth initialization...');
        setState(prev => ({ ...prev, isLoading: true }));

        try {
            console.log('Checking if authenticated...');
            if (AuthService.isAuthenticated()) {
                console.log('User is authenticated, setting up tokens...');
                // Устанавливаем токен для API запросов при инициализации
                const accessToken = AuthService.getAccessToken();
                if (accessToken) {
                    AuthService.setTokens({ accessToken });
                }
                
                // Сначала берем данные из токена (быстро)
                console.log('Getting user from token...');
                const tokenUser = AuthService.getUserFromToken();
                console.log('Token user:', JSON.stringify(tokenUser));

                if (tokenUser) {
                    console.log('Setting user from token...');
                    setState({
                        user: tokenUser,
                        isAuthenticated: true,
                        isLoading: false,
                        error: null,
                    });

                    // Затем обновляем с сервера (асинхронно)
                    try {
                        console.log('Fetching user from server...');
                        const serverUser = await AuthService.fetchCurrentUser();
                        console.log("Server user:", JSON.stringify(serverUser))
                        setState(prev => ({ ...prev, user: serverUser }));
                    } catch (error) {
                        console.error('Failed to fetch user from server:', error);
                        // Используем данные из токена, но все равно считаем аутентифицированным
                        console.log('Using token user as fallback...');
                        setState(prev => ({ 
                            ...prev, 
                            user: tokenUser,
                            isAuthenticated: true,
                            isLoading: false,
                            error: null
                        }));
                    }
                } else {
                    // Токен есть, но не можем получить пользователя - токен невалиден
                    console.log('Token exists but user data invalid, removing tokens...');
                    AuthService.removeTokens();
                    setState({
                        user: null,
                        isAuthenticated: false,
                        isLoading: false,
                        error: null,
                    });
                }
            } else {
                // Не аутентифицирован
                console.log('User not authenticated');
                setState({
                    user: null,
                    isAuthenticated: false,
                    isLoading: false,
                    error: null,
                });
            }
        } catch (error) {
            console.error('Auth initialization error:', error);
            setState({
                user: null,
                isAuthenticated: false,
                isLoading: false,
                error: 'Failed to initialize authentication',
            });
        }
    };

    const login = useCallback(() => {
        AuthService.loginWithHH();
    }, []);

    const logout = useCallback(() => {
        AuthService.logout();
        setState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
        });
    }, []);

    const refreshUser = useCallback(async () => {
        try {
            const user = await AuthService.fetchCurrentUser();
            setState(prev => ({ 
                ...prev, 
                user, 
                isAuthenticated: true,
                isLoading: false,
                error: null
            }));
        } catch (error) {
            console.error('Failed to refresh user:', error);
            // If fetch fails, try to get user from token
            const tokenUser = AuthService.getUserFromToken();
            if (tokenUser) {
                setState(prev => ({ 
                    ...prev, 
                    user: tokenUser, 
                    isAuthenticated: true,
                    isLoading: false,
                    error: null
                }));
            } else {
                setState(prev => ({ 
                    ...prev, 
                    isLoading: false,
                    error: 'Failed to refresh user data'
                }));
            }
        }
    }, []);

    const value: AuthContextType = {
        ...state,
        login,
        logout,
        refreshUser,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};