import api from './api';
import { AuthService } from './auth.service';
import type { UserInfo } from '../types/auth.types';

export interface TariffProcessCallbacks {
    setPaymentLoading: (loading: boolean) => void;
    setErrorDialogMessage: (message: string) => void;
    setIsErrorDialogOpen: (open: boolean) => void;
    setIsDialogOpen: (open: boolean) => void;
    setEmail: (email: string) => void;
    setEmailError: (error: string) => void;
    handlePaymentSubmit: (providedEmail?: string, providedPhone?: string) => Promise<void>;
    navigate?: (path: string, options?: { replace?: boolean }) => void;
}

export class ProcessTariffService {
    /**
     * Обработка открытия диалога для выбора тарифа
     * @param price - Цена тарифа (0 для пробного)
     * @param userInfo - Информация о пользователе
     * @param callbacks - Колбэки для управления состоянием компонента
     */
    static async handleOpenDialog(
        price: number,
        userInfo: UserInfo | undefined,
        callbacks: TariffProcessCallbacks
    ): Promise<void> {

        // Проверяем авторизован ли пользователь
        const hhRedirectUrl = AuthService.loginWithHH();

        if (hhRedirectUrl !== "") {
            // Пользователь не авторизован
            if (price === 0) {
                try {
                    localStorage.setItem('pending_promo_tariff', 'true');
                    await new Promise(resolve => setTimeout(resolve, 500));
                } catch (e) {
                    console.error("Failed to set storage:", e);
                }
            }
            window.location.href = hhRedirectUrl;
        } else if (price === 0) {
            // Пользователь авторизован и это бесплатный тариф (пробный)
            await this.handlePromoTariffActivation(callbacks);
        } else {
            // Пользователь авторизован и это платный тариф
            await this.handlePaidTariff(userInfo, callbacks);
        }
    }

    /**
     * Активация пробного тарифа для авторизованного пользователя
     */
    private static async handlePromoTariffActivation(
        callbacks: TariffProcessCallbacks
    ): Promise<void> {
        const { setPaymentLoading, setErrorDialogMessage, setIsErrorDialogOpen, navigate } = callbacks;

        try {
            setPaymentLoading(true);
            const response = await api.post<string>('/users/activate-promo-tariff');

            // Если сервер вернул сообщение об ошибке
            if (response.data) {
                setErrorDialogMessage(response.data);
                setIsErrorDialogOpen(true);
            } else {
                // Успешная активация - перенаправляем на /search
                if (navigate) {
                    navigate('/search', { replace: true });
                } else {
                    window.location.reload();
                }
            }
        } catch (error) {
            console.error('Failed to activate promo tariff:', error);
            setErrorDialogMessage("Произошла ошибка при активации тарифа");
            setIsErrorDialogOpen(true);
        } finally {
            setPaymentLoading(false);
        }
    }

    /**
     * Обработка платного тарифа
     */
    private static async handlePaidTariff(
        userInfo: UserInfo | undefined,
        callbacks: TariffProcessCallbacks
    ): Promise<void> {
        const {
            setIsDialogOpen,
            setEmail,
            setEmailError,
            handlePaymentSubmit,
            setErrorDialogMessage,
            setIsErrorDialogOpen
        } = callbacks;

        // Если есть email в userInfo, сразу создаем платеж
        if (userInfo?.email) {
            await handlePaymentSubmit(userInfo.email);
            return;
        }

        // Если авторизован, но нет email в userInfo, получаем данные через /me
        try {
            const response = await api.get<UserInfo>('/me');
            if (response.data.email) {
                // Если получили email, создаем платеж
                await handlePaymentSubmit(response.data.email);
            } else if (userInfo?.phone) {
                // Если нет email, но есть phone, создаем платеж с phone
                await handlePaymentSubmit(undefined, userInfo.phone);
            } else {
                // Если нет ни email, ни phone, показываем диалог для ввода
                setIsDialogOpen(true);
                setEmail("");
                setEmailError("");
            }
        } catch (error) {
            console.error('Failed to fetch user info:', error);
            // В случае ошибки показываем диалог с ошибкой
            setErrorDialogMessage("Произошла ошибка запроса профиля пользователя");
            setIsErrorDialogOpen(true);
        }
    }
}
