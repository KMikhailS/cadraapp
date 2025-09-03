// OAuthCallback.tsx
import { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router';
import { AuthService } from '../services/auth.service';
import { useAuth } from '../contexts/AuthContext';

export const OAuthCallback: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { refreshUser } = useAuth();

    useEffect(() => {
        const handleCallback = async () => {
            const accessToken = searchParams.get('token');
            const refreshToken = searchParams.get('refreshToken');
            const error = searchParams.get('error');

            if (error) {
                console.error('OAuth2 error:', error);
                navigate('/login?error=' + encodeURIComponent(error), { replace: true });
                return;
            }

            if (accessToken) {
                AuthService.setTokens({
                    accessToken,
                    refreshToken: refreshToken || undefined
                });

                const returnUrl = '/dashboard';
                // sessionStorage.removeItem('oauth_return_url');

                // Обновляем состояние в контексте
                await refreshUser();
                navigate(returnUrl, { replace: true });
            } else {
                navigate('/', { replace: true });
            }
        };

        handleCallback();
    }, [searchParams, navigate, refreshUser]);

    return <div>Завершение авторизации...</div>;
};
