import {type FunctionComponent, useState, useEffect, useRef} from "react";
import { Typography, Box, Button } from "@mui/material";
import { useNavigate } from "react-router";
import type {UserInfo} from "../types/auth.types.ts";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "./ui/dialog";
import {ProcessTariffService} from "../services/processTariffService";

interface PromoTariffBannerProps {
    userInfo?: UserInfo;
    isVisible: boolean;
    inside?: boolean;
}

const PromoTariffBanner: FunctionComponent<PromoTariffBannerProps> = ({
    userInfo,
    isVisible,
    inside = false
}) => {
    const navigate = useNavigate();

    // Состояние dismissal
    const [isDismissed, setIsDismissed] = useState(() => {
        try {
            return localStorage.getItem('promo_banner_dismissed') === 'true';
        } catch {
            return false;
        }
    });

    // Состояние для обработки тарифа
    const [paymentLoading, setPaymentLoading] = useState(false);
    const [isErrorDialogOpen, setIsErrorDialogOpen] = useState(false);
    const [errorDialogMessage, setErrorDialogMessage] = useState("Произошла ошибка запроса профиля пользователя");

    // Состояние для отслеживания позиции баннера относительно футера
    const [bannerBottom, setBannerBottom] = useState(0);
    const bannerRef = useRef<HTMLDivElement>(null);

    // Отслеживание позиции футера для предотвращения наложения
    useEffect(() => {
        const handleScroll = () => {
            const footer = document.querySelector('footer');
            if (!footer || !bannerRef.current) return;

            const footerRect = footer.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // Если футер входит в зону видимости снизу
            if (footerRect.top < windowHeight) {
                // Вычисляем, насколько нужно поднять баннер
                const overlap = windowHeight - footerRect.top;
                setBannerBottom(overlap);
            } else {
                // Футер не виден, баннер в обычной позиции
                setBannerBottom(0);
            }
        };

        // Добавляем слушатель прокрутки
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleScroll);

        // Вызываем сразу для инициализации
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, []);

    const handleDismiss = () => {
        try {
            localStorage.setItem('promo_banner_dismissed', 'true');
            setIsDismissed(true);
        } catch (error) {
            console.error('Failed to save dismiss state:', error);
        }
    };

    const handleTryClick = async () => {
        await ProcessTariffService.handleOpenDialog(
            0, // Пробный тариф (бесплатный, без оплаты)
            userInfo,
            {
                setPaymentLoading,
                setErrorDialogMessage,
                setIsErrorDialogOpen,
                setIsDialogOpen: () => {}, // Не используется для пробного тарифа
                setEmail: () => {}, // Не используется для пробного тарифа
                setEmailError: () => {}, // Не используется для пробного тарифа
                handlePaymentSubmit: async () => {}, // Не используется для пробного тарифа
                navigate
            }
        );
    };

    // Не показывать, если dismissed (только для !inside) ИЛИ не в области видимости
    if (!isVisible) return null;
    if (!inside && isDismissed) return null;

    return (
        <>
            <Box
                ref={bannerRef}
                sx={{
                    position: inside ? 'relative' : 'fixed',
                    bottom: inside ? 'auto' : `${bannerBottom}px`,
                    left: inside ? 'auto' : 0,
                    right: inside ? 'auto' : 0,
                    zIndex: inside ? 'auto' : 1000,
                    backgroundColor: '#E3F2FD',
                    border: '2px solid #2196F3',
                    borderBottom: inside ? '2px solid #2196F3' : 'none',
                    borderTopLeftRadius: '24px',
                    borderTopRightRadius: '24px',
                    borderBottomLeftRadius: inside ? '24px' : 0,
                    borderBottomRightRadius: inside ? '24px' : 0,
                    boxShadow: '0 -4px 12px rgba(0, 0, 0, 0.1)',
                    padding: '24px 48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: inside ? '20px' : 0,
                    width: inside ? '100%' : 'auto',
                }}
            >
                <Box className="flex items-center justify-between gap-8 max-w-[1200px] w-full">
                    <Box className="flex-1">
                        <Typography
                            sx={{
                                fontWeight: '700',
                                fontSize: '24px',
                                color: '#000',
                                lineHeight: 1.2,
                            }}
                        >
                            Пробный <span style={{ color: '#248B3E' }}>бесплатный</span> тариф на 3 дня
                        </Typography>
                        <Typography
                            sx={{
                                fontWeight: '400',
                                fontSize: '16px',
                                color: '#000',
                                marginTop: '6px',
                            }}
                        >
                            Протестируйте сервис уже сегодня
                        </Typography>
                    </Box>

                    <Box className="flex items-center gap-4">
                        {!inside && (
                            <Button
                                onClick={handleDismiss}
                                variant="text"
                                sx={{
                                    minWidth: 'auto',
                                    padding: '8px 16px',
                                    color: '#666',
                                    fontSize: '15px',
                                    textTransform: 'none',
                                    fontWeight: '500',
                                    '&:hover': {
                                        backgroundColor: 'rgba(0, 0, 0, 0.04)',
                                    }
                                }}
                            >
                                Скрыть
                            </Button>
                        )}

                        <Button
                            onClick={handleTryClick}
                            variant="contained"
                            sx={{
                                backgroundColor: '#000',
                                color: '#fff',
                                fontWeight: '700',
                                fontSize: '18px',
                                padding: '16px 40px',
                                borderRadius: '16px',
                                textTransform: 'none',
                                '&:hover': {
                                    backgroundColor: '#222',
                                },
                            }}
                        >
                            Попробовать →
                        </Button>
                    </Box>
                </Box>

                {paymentLoading && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[1px]"
                        role="dialog"
                        aria-modal="true"
                    >
                        <div className="flex flex-col items-center gap-4 rounded-xl bg-white p-6 shadow-xl">
                            <div className="h-10 w-10 rounded-full border-4 border-neutral-200 border-t-neutral-600" />
                            <div className="text-base font-medium text-neutral-800">
                                Активация тарифа
                            </div>
                        </div>
                    </div>
                )}
            </Box>

            <Dialog open={isErrorDialogOpen} onOpenChange={setIsErrorDialogOpen}>
                <DialogContent className="w-[calc(100vw-2rem)] max-w-[90vw] sm:max-w-[425px] p-4 sm:p-6">
                    <DialogHeader>
                        <DialogTitle className="text-center text-base sm:text-lg font-semibold leading-tight">
                            {errorDialogMessage}
                        </DialogTitle>
                    </DialogHeader>
                    <div className="flex justify-center py-4">
                        <Button
                            onClick={() => setIsErrorDialogOpen(false)}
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

export default PromoTariffBanner;
