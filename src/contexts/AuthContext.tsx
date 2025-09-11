import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type {AuthState} from '../types/auth.types';
import { AuthService } from '../services/auth.service';

interface AuthContextType extends AuthState {
    // login: () => void;
    logout: () => void;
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
    const [state, setState] = useState<AuthState>({
        isAuthenticated: false,
        isLoading: true,
        error: null,
    });

    // Инициализация при загрузке
    useEffect(() => {
        initializeAuth();
    }, []);

    const initializeAuth = async () => {
        setState(prev => ({ ...prev, isLoading: true }));

        try {
            if (AuthService.isAuthenticated()) {
                console.log('User is authenticated, setting up tokens...');
                // Устанавливаем токен для API запросов при инициализации
                const accessToken = AuthService.getAccessToken();
                if (accessToken) {
                    AuthService.setTokens({ accessToken });
                }
                
                // Сначала берем данные из токена (быстро)
                const tokenUser = AuthService.getUserFromToken();

                if (tokenUser) {
                    setState({
                        // user: tokenUser,
                        isAuthenticated: true,
                        isLoading: false,
                        error: null,
                    });
                } else {
                    // Токен есть, но не можем получить пользователя - токен невалиден
                    AuthService.removeTokens();
                    setState({
                        isAuthenticated: false,
                        isLoading: false,
                        error: null,
                    });
                }
            } else {
                // Не аутентифицирован
                setState({
                    isAuthenticated: false,
                    isLoading: false,
                    error: null,
                });
            }
        } catch (error) {
            console.error('Auth initialization error:', error);
            setState({
                isAuthenticated: false,
                isLoading: false,
                error: 'Failed to initialize authentication',
            });
        }
    };

    // const login = useCallback(() => {
    //     AuthService.loginWithHH();
    // }, []);

    const logout = useCallback(() => {
        AuthService.logout();
        setState({
            isAuthenticated: false,
            isLoading: false,
            error: null,
        });
    }, []);

    const value: AuthContextType = {
        ...state,
        // login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};