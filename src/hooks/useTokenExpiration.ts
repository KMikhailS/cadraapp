import { useEffect, useCallback } from 'react';
import { AuthService } from '../services/auth.service';
import { useAuth } from '../contexts/AuthContext';

export const useTokenExpiration = () => {
    const { logout } = useAuth();

    const checkTokenExpiration = useCallback(() => {
        const token = AuthService.getAccessToken();

        if (token && AuthService.isTokenExpired(token)) {
            // Пробуем обновить токен
            const refreshToken = AuthService.getRefreshToken();

            if (refreshToken && !AuthService.isTokenExpired(refreshToken)) {
                AuthService.refreshToken().catch(() => {
                    logout();
                });
            } else {
                logout();
            }
        }
    }, [logout]);

    useEffect(() => {
        // Проверяем каждые 30 секунд
        const interval = setInterval(checkTokenExpiration, 30000);

        // Проверяем при фокусе окна
        const handleFocus = () => checkTokenExpiration();
        window.addEventListener('focus', handleFocus);

        return () => {
            clearInterval(interval);
            window.removeEventListener('focus', handleFocus);
        };
    }, [checkTokenExpiration]);
};