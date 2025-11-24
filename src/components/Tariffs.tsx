import {type FunctionComponent, useEffect, useState, useRef} from "react";
import { Box, Typography } from "@mui/material";
import TariffComponent from "./TariffComponent.tsx";
import PromoTariffBanner from "./PromoTariffBanner.tsx";
import { useSearchParams } from 'react-router';
import { AuthService } from '../services/auth.service';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import type { UserInfo } from '../types/auth.types';

export type FrameComponentType = {
    className?: string;
    userInfo?: UserInfo;
    inside?: boolean;
};

const Tariffs: FunctionComponent<FrameComponentType> = ({
    className = "",
    userInfo,
    inside = false,
}) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { isAuthenticated } = useAuth();
    const [showPromoTariff, setShowPromoTariff] = useState(true);

    // Ref для секции тарифов
    const tariffsRef = useRef<HTMLDivElement>(null);
    const [isInView, setIsInView] = useState(false);

    // Обработка токенов после возврата с оплаты
    useEffect(() => {
        const handlePaymentCallback = async () => {
            const accessToken = searchParams.get('accessToken');
            const refreshToken = searchParams.get('refreshToken');
            const error = searchParams.get('error');

            if (error) {
                console.error('Payment callback error:', error);
                // TODO: Показать уведомление пользователю об ошибке
                // Очищаем параметры из URL
                setSearchParams({});
                return;
            }

            if (accessToken && refreshToken) {
                console.log('Processing payment callback, setting tokens...');

                // Сохраняем токены
                AuthService.setTokens({
                    accessToken,
                    refreshToken
                });

                // Очищаем параметры из URL для безопасности
                setSearchParams({});

                // Перезагружаем страницу для обновления состояния авторизации
                window.location.reload();
            }
        };

        handlePaymentCallback();
    }, [searchParams, setSearchParams]);

    // Проверяем, нужно ли показывать пробный тариф
    useEffect(() => {
        const checkTariffAvailability = async () => {
            if (isAuthenticated) {
                try {
                    const response = await api.get<boolean>('/users/has-selected-tariffs');
                    // Если у пользователя есть выбранные тарифы, скрываем пробный
                    setShowPromoTariff(!response.data);
                } catch (error) {
                    console.error('Failed to check tariff availability:', error);
                    // В случае ошибки показываем пробный тариф
                    setShowPromoTariff(true);
                }
            } else {
                // Для неавторизованных пользователей показываем пробный тариф
                setShowPromoTariff(true);
            }
        };

        checkTariffAvailability();
    }, [isAuthenticated]);

    // IntersectionObserver для отслеживания видимости
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            {
                threshold: 0.1, // Показывать баннер, когда 10% секции видимо
                rootMargin: '0px 0px -100px 0px', // Показывать раньше, когда до края 100px
            }
        );

        if (tariffsRef.current) {
            observer.observe(tariffsRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <>
            <main
                ref={tariffsRef}
                id="tariffs"
                className={`self-stretch h-[1164px] flex items-start justify-center !pt-0 !pb-[234px] !pl-0 !pr-0 box-border max-w-full mq750:!pb-[99px] mq750:box-border mq1225:!pb-[152px] mq1225:box-border ${className}`}
            >
            <Box className="w-full max-w-[1440px] flex flex-col items-center !pt-[79px] !pb-[82px] !pl-24 !pr-24 box-border gap-[93px] mq750:!pl-12 mq750:!pr-12 mq450:!pl-5 mq450:!pr-5 mq450:!pt-[33px] mq450:!pb-[34px] mq450:gap-[46px] mq1050:!pt-[51px] mq1050:!pb-[53px]">
                <Typography
                    className="!m-0 relative flex items-center justify-center text-center z-[1] mq750:text-[51px] mq450:text-[38px]"
                    variant="inherit"
                    variantMapping={{ inherit: "h2" }}
                    sx={{ fontWeight: "700", fontSize: "64px" }}
                >
                    Тарифы
                </Typography>

                <Box className="w-full flex items-start justify-center gap-24 max-w-[1200px] mq750:gap-12 mq450:gap-6">

                    <TariffComponent
                        title="Старт"
                        price={750}
                        color="#34c759"
                        totalResponses={200}
                        userInfo={userInfo}
                        features={[
                            "50 откликов в день",
                            "подбор вакансий под резюме",
                            "действителен 14 дней"
                        ]}
                    />

                    <TariffComponent
                        title="Продвинутый"
                        price={1550}
                        color="#0088ff"
                        totalResponses={500}
                        userInfo={userInfo}
                        features={[
                            "100 откликов в день",
                            "подбор вакансий под резюме",
                            "генерация и добавление сопроводительных писем",
                            "действителен 30 дней"
                        ]}
                    />

                    <TariffComponent
                        title="Премиум"
                        price={2900}
                        color="#000"
                        totalResponses={1500}
                        userInfo={userInfo}
                        features={[
                            "200 откликов в день",
                            "подбор вакансий под резюме",
                            "генерация и добавление сопроводительных писем",
                            "действителен 60 дней"
                        ]}
                    />
                </Box>
            </Box>
        </main>

        {/* Фиксированный баннер пробного тарифа */}
        <PromoTariffBanner
            userInfo={userInfo}
            isVisible={inside ? showPromoTariff : (showPromoTariff && isInView)}
            inside={inside}
        />
        </>
    );
};

export default Tariffs;
