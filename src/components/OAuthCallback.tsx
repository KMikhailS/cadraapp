import {useEffect, useState} from 'react';
import {useNavigate, useSearchParams} from 'react-router';
import {AuthService} from '../services/auth.service';
import api from '../services/api';
import {Dialog, DialogContent, DialogHeader, DialogTitle} from './ui/dialog';
import {Button} from '@mui/material';

export const OAuthCallback: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isErrorDialogOpen, setIsErrorDialogOpen] = useState(false);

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

                // Проверяем, есть ли флаг о намерении активировать пробный тариф
                const pendingPromoTariffLocal = localStorage.getItem('pending_promo_tariff');
                if (pendingPromoTariffLocal === 'true') {
                    console.log("Check pendingPromoTariff is true")
                    try {
                        // Вызываем API для активации пробного тарифа
                        const response = await api.post<string>('/users/activate-promo-tariff');
                        // Если сервер вернул сообщение об ошибке
                        if (response.data) {
                            setErrorMessage(response.data);
                            setIsErrorDialogOpen(true);
                            localStorage.removeItem('pending_promo_tariff');
                            return; // Не переходим на /search сразу
                        }

                        console.log('Promo tariff activated successfully');
                    } catch (error) {
                        console.error('Failed to activate promo tariff:', error);
                    } finally {
                        // Очищаем флаг независимо от результата
                        localStorage.removeItem('pending_promo_tariff');
                        sessionStorage.removeItem('pending_promo_tariff');
                    }
                }

                const returnUrl = '/search';
                navigate(returnUrl, { replace: true });
            } else {
                navigate('/', { replace: true });
            }
        };

        handleCallback();
    }, [searchParams, navigate]);

    const handleCloseErrorDialog = () => {
        setIsErrorDialogOpen(false);
        navigate('/search', { replace: true });
    };

    return (
        <>
            <div>Завершение авторизации...</div>

            <Dialog open={isErrorDialogOpen} onOpenChange={setIsErrorDialogOpen}>
                <DialogContent className="w-[calc(100vw-2rem)] max-w-[90vw] sm:max-w-[425px] p-4 sm:p-6">
                    <DialogHeader>
                        <DialogTitle className="text-center text-base sm:text-lg font-semibold leading-tight">
                            {errorMessage}
                        </DialogTitle>
                    </DialogHeader>
                    <div className="flex justify-center py-4">
                        <Button
                            onClick={handleCloseErrorDialog}
                            variant="contained"
                            sx={{
                                backgroundColor: "#fcc979",
                                color: "#000",
                                fontWeight: "600",
                                fontSize: { xs: "13px", sm: "14px" },
                                padding: { xs: "8px 16px", sm: "8px 24px" },
                                borderRadius: "8px",
                                textTransform: "none",
                                "&:hover": {
                                    backgroundColor: "#fbb860"
                                }
                            }}
                        >
                            OK
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
};
