import {type FunctionComponent, useEffect, useState, useRef} from "react";
import { Typography, Box } from "@mui/material";
import TariffComponentMobile from "./TariffComponentMobile";
import PromoTariffBannerMobile from "./PromoTariffBannerMobile.tsx";
import HamburgerMenu from "./HamburgerMenu";
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';
import type { UserInfo } from "../../types/auth.types";

export type FrameComponent6Type = {
    className?: string;
    userInfo?: UserInfo;
    inside?: boolean;
};

const TarifsMobile: FunctionComponent<FrameComponent6Type> = ({
    className = "",
    userInfo,
    inside = false
}) => {
    const { isAuthenticated } = useAuth();
    const [showPromoTariff, setShowPromoTariff] = useState(true);

    // Ref для секции тарифов
    const tariffsRef = useRef<HTMLDivElement>(null);
    const [isInView, setIsInView] = useState(false);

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
            <Box className="w-full bg-[#fbfcfc] relative">
                <Box className="absolute top-[20px] left-[20px]">
                    <HamburgerMenu />
                </Box>

                <section
                    ref={tariffsRef}
                    className={`self-stretch flex items-start !pt-[88px] !pb-[27px] !pl-9 !pr-[21px] box-border max-w-full text-left text-[32px] text-[#000] font-[Raleway] ${className}`}
                >
                <Box className="flex-1 flex flex-col items-center gap-[38px] max-w-full">
                    <Box className="w-full flex items-center justify-center !pt-0 !pb-[5px] !pl-0 !pr-0 box-border max-w-full">
                        <Typography
                            className="!m-0 relative text-center max-w-full"
                            variant="inherit"
                            variantMapping={{ inherit: "h2" }}
                            sx={{ fontWeight: "700" }}
                        >
                            Тарифы
                        </Typography>
                    </Box>

                {/* Баннер сразу после заголовка для inside режима */}
                {inside && showPromoTariff && (
                    <PromoTariffBannerMobile
                        userInfo={userInfo}
                        isVisible={true}
                        inside={inside}
                    />
                )}

                <TariffComponentMobile
                    title="Старт"
                    price={750}
                    color="#34c759"
                    totalResponses={200}
                    features={[
                        "50 откликов в день",
                        "подбор вакансий под резюме",
                        "действителен 14 дней"
                    ]}
                />

                <TariffComponentMobile
                    title="Продвинутый"
                    price={1550}
                    color="#0088ff"
                    totalResponses={500}
                    features={[
                        "100 откликов в день",
                        "подбор вакансий под резюме",
                        "генерация и добавление сопроводительных писем",
                        "действителен 30 дней"
                    ]}
                />

                <TariffComponentMobile
                    title="Премиум"
                    price={2900}
                    color="#000"
                    totalResponses={1500}
                    features={[
                        "200 откликов в день",
                        "подбор вакансий под резюме",
                        "генерация и добавление сопроводительных писем",
                        "действителен 60 дней"
                    ]}
                />
            </Box>
            </section>

            {/* Фиксированный баннер пробного тарифа (только для !inside режима) */}
            {!inside && (
                <PromoTariffBannerMobile
                    userInfo={userInfo}
                    isVisible={showPromoTariff && isInView}
                    inside={false}
                />
            )}
            </Box>
        </>
    );
};

export default TarifsMobile;
