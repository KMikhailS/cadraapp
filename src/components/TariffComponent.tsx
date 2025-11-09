import {type FunctionComponent, useState} from "react";
import api from "../services/api.ts";
import type {PaymentResponse, UserInfo} from "../types/auth.types.ts";
import {Box, Button, Typography, TextField} from "@mui/material";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "./ui/dialog";
import {useAuth} from "../contexts/AuthContext.tsx";
import {AuthService} from "../services/auth.service.ts";

type TariffComponentProps = {
    title: string;
    price: number;
    color: string;
    features: string[];
    totalResponses: number;
    description?: string;
    userInfo?: UserInfo;
};

const TariffComponent: FunctionComponent<TariffComponentProps> = ({
                                                                      title,
                                                                      price,
                                                                      color,
                                                                      features,
                                                                      totalResponses,
                                                                      userInfo,
                                                                  }) => {
    const { isAuthenticated } = useAuth();
    const [paymentLoading, setPaymentLoading] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
    const [isErrorDialogOpen, setIsErrorDialogOpen] = useState(false);
    const [email, setEmail] = useState("");
    const [emailError, setEmailError] = useState("");

    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleOpenDialog = async () => {
        // Если есть email в userInfo, сразу создаем платеж
        if (userInfo?.email) {
            handlePaymentSubmit(userInfo.email);
            return;
        }

        // Проверяем авторизован ли пользователь
        if (!isAuthenticated) {
            // Перенаправляем на страницу авторизации HH
            const hhRedirectUrl = AuthService.loginWithHH();
            if (hhRedirectUrl !== "") {
                window.location.href = hhRedirectUrl;
            }
            return;
        }

        // Если авторизован, но нет email в userInfo, получаем данные через /me
        try {
            const response = await api.get<UserInfo>('/me');
            if (response.data.email) {
                // Если получили email, создаем платеж
                handlePaymentSubmit(response.data.email);
            } else if (userInfo?.phone) {
                // Если нет email, но есть phone, создаем платеж с phone
                handlePaymentSubmit(undefined, userInfo.phone);
            } else {
                // Если нет ни email, ни phone, показываем диалог для ввода
                setIsDialogOpen(true);
                setEmail("");
                setEmailError("");
            }
        } catch (error) {
            console.error('Failed to fetch user info:', error);
            // В случае ошибки показываем диалог с ошибкой
            setIsErrorDialogOpen(true);
        }
    };

    const handleCloseDialog = () => {
        setIsDialogOpen(false);
        setEmail("");
        setEmailError("");
    };

    const handlePaymentSubmit = async (providedEmail?: string, providedPhone?: string) => {
        // Используем предоставленный email, email из userInfo или из поля ввода
        const emailToUse = providedEmail || userInfo?.email || email;
        const phoneToUse = providedPhone || userInfo?.phone;

        // Если есть email, используем его
        if (emailToUse && emailToUse.trim()) {
            if (!validateEmail(emailToUse)) {
                setEmailError("Введите корректный email адрес");
                return;
            }

            try {
                setPaymentLoading(true);
                setIsDialogOpen(false);

                const response = await api.post<PaymentResponse>('/payments/create', {
                    tariffName: title,
                    email: emailToUse
                });

                if (response.data.confirmation?.confirmation_url) {
                    console.log("payment url " + response.data.confirmation?.confirmation_url)
                    window.location.href = response.data.confirmation.confirmation_url;
                }
            } catch (error) {
                console.error('Failed to create payment:', error);
            } finally {
                setPaymentLoading(false);
                setEmail("");
            }
        } else if (phoneToUse && phoneToUse.trim()) {
            // Если нет email, но есть phone, используем phone
            try {
                setPaymentLoading(true);
                setIsDialogOpen(false);

                const response = await api.post<PaymentResponse>('/payments/create', {
                    tariffName: title,
                    phone: phoneToUse
                });

                if (response.data.confirmation?.confirmation_url) {
                    console.log("payment url " + response.data.confirmation?.confirmation_url)
                    window.location.href = response.data.confirmation.confirmation_url;
                }
            } catch (error) {
                console.error('Failed to create payment:', error);
            } finally {
                setPaymentLoading(false);
            }
        } else {
            // Если нет ни email, ни phone, показываем ошибку
            setEmailError("Введите email адрес");
        }
    };
    return (
        <Box
            className="h-[700px] rounded-[30px] bg-[#fff] border-solid border-[2px] box-border flex flex-col items-start !pt-[40px] !pb-[40px] !px-[60px]"
            sx={{ borderColor: color, flex: '1 1 0%', minWidth: '450px' }}
        >
            <Box className="w-full flex flex-col items-center gap-[20px] mb-[30px]">
                <Box className="flex flex-col items-center gap-[8px]">
                    <Typography
                        className="!m-0 relative text-center"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "700", letterSpacing: "0.3px", fontSize: "32px", color: color }}
                    >
                        {title}
                    </Typography>
                    <Box className="flex flex-col items-center gap-[4px]">
                        {/*<Typography*/}
                        {/*    className="!m-0 relative"*/}
                        {/*    variant="inherit"*/}
                        {/*    variantMapping={{ inherit: "p" }}*/}
                        {/*    sx={{*/}
                        {/*        fontWeight: "500",*/}
                        {/*        letterSpacing: "0.3px",*/}
                        {/*        fontSize: "30px",*/}
                        {/*        color: "#555",*/}
                        {/*        textDecoration: "line-through"*/}
                        {/*    }}*/}
                        {/*>*/}
                        {/*    {price} ₽*/}
                        {/*</Typography>*/}
                        <Typography
                            className="!m-0 relative"
                            variant="inherit"
                            variantMapping={{ inherit: "p" }}
                            sx={{ fontWeight: "700", letterSpacing: "0.3px", fontSize: "32px", color: "#000" }}
                        >
                            {price} ₽
                        </Typography>
                    </Box>
                </Box>

                <Box className="w-full flex flex-col items-start gap-3">
                    {features.map((feature, index) => (
                        <Box key={index} className="flex items-start gap-2 w-full">
                            <Typography
                                className="!m-0 relative"
                                variant="inherit"
                                variantMapping={{ inherit: "span" }}
                                sx={{ fontWeight: "700", letterSpacing: "0.3px", fontSize: "20px", color: color, minWidth: "12px" }}
                            >
                                •
                            </Typography>
                            <Typography
                                className="!m-0 relative flex-1 text-left"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontWeight: "400", letterSpacing: "0.3px", fontSize: "19px", color: "#000", lineHeight: "1.5" }}
                            >
                                {feature}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Box>

            <Box className="w-full flex flex-col items-center gap-4 mt-auto">
                <Typography
                    className="!m-0 relative text-center"
                    variant="inherit"
                    variantMapping={{ inherit: "p" }}
                    sx={{ fontWeight: "600", letterSpacing: "0.3px", fontSize: "24px", color: "#000" }}
                >
                    Всего откликов: {totalResponses}
                </Typography>
                <Button
                    onClick={handleOpenDialog}
                    variant="contained"
                    className="z-[1]"
                    sx={{
                        backgroundColor: "#fcc979",
                        color: "#000",
                        fontWeight: "700",
                        fontSize: "22px",
                        padding: "16px 48px",
                        borderRadius: "20px",
                        textTransform: "none",
                        "&:hover": {
                            backgroundColor: "#fbb860"
                        }
                    }}
                >
                    Оформить тариф
                </Button>
                {paymentLoading && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[1px]"
                        role="dialog"
                        aria-modal="true"
                    >
                        <div className="flex flex-col items-center gap-4 rounded-xl bg-white p-6 shadow-xl">
                            <div className="h-10 w-10 rounded-full border-4 border-neutral-200 border-t-neutral-600" />
                            <div className="text-base font-medium text-neutral-800">
                                Создание платежа
                            </div>
                        </div>
                    </div>
                )}
            </Box>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="sm:max-w-[425px] mx-4">
                    <DialogHeader>
                        <DialogTitle className="text-center text-lg font-semibold">
                            Введите email куда будет отправлен чек о покупке
                        </DialogTitle>
                    </DialogHeader>
                    <div className="flex flex-col gap-4 py-4">
                        <TextField
                            fullWidth
                            type="email"
                            placeholder="example@mail.com"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (emailError) setEmailError("");
                            }}
                            error={!!emailError}
                            helperText={emailError}
                            autoFocus
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "8px",
                                }
                            }}
                        />
                        <div className="flex gap-3 justify-end">
                            <Button
                                onClick={handleCloseDialog}
                                variant="outlined"
                                sx={{
                                    color: "#000",
                                    borderColor: "#d1d5db",
                                    fontWeight: "600",
                                    fontSize: "14px",
                                    padding: "8px 24px",
                                    borderRadius: "8px",
                                    textTransform: "none",
                                    "&:hover": {
                                        borderColor: "#9ca3af",
                                        backgroundColor: "#f9fafb"
                                    }
                                }}
                            >
                                Отмена
                            </Button>
                            <Button
                                onClick={() => handlePaymentSubmit()}
                                variant="contained"
                                sx={{
                                    backgroundColor: "#fcc979",
                                    color: "#000",
                                    fontWeight: "600",
                                    fontSize: "14px",
                                    padding: "8px 24px",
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
                    </div>
                </DialogContent>
            </Dialog>

            <Dialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen}>
                <DialogContent className="sm:max-w-[425px] mx-4">
                    <DialogHeader>
                        <DialogTitle className="text-center text-lg font-semibold">
                            Чтобы оплатить тариф нужно авторизоваться через hh.ru
                        </DialogTitle>
                    </DialogHeader>
                    <div className="flex justify-center py-4">
                        <Button
                            onClick={() => setIsAuthDialogOpen(false)}
                            variant="contained"
                            sx={{
                                backgroundColor: "#fcc979",
                                color: "#000",
                                fontWeight: "600",
                                fontSize: "14px",
                                padding: "8px 24px",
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

            <Dialog open={isErrorDialogOpen} onOpenChange={setIsErrorDialogOpen}>
                <DialogContent className="sm:max-w-[425px] mx-4">
                    <DialogHeader>
                        <DialogTitle className="text-center text-lg font-semibold">
                            Произошла ошибка запроса профиля пользователя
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
                                fontSize: "14px",
                                padding: "8px 24px",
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
        </Box>
    );
};
export default TariffComponent;
