import {type FunctionComponent, useState} from "react";
import api from "../services/api.ts";
import type {PaymentResponse} from "../types/auth.types.ts";
import {Box, Button, Typography, TextField} from "@mui/material";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "./ui/dialog";

type TariffComponentProps = {
    title: string;
    price: number;
    color: string;
    features: string[];
    totalResponses: number;
    description?: string;
};

const TariffComponent: FunctionComponent<TariffComponentProps> = ({
                                                                      title,
                                                                      price,
                                                                      color,
                                                                      features,
                                                                      totalResponses,
                                                                  }) => {
    const [paymentLoading, setPaymentLoading] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [email, setEmail] = useState("");
    const [emailError, setEmailError] = useState("");

    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleOpenDialog = () => {
        setIsDialogOpen(true);
        setEmail("");
        setEmailError("");
    };

    const handleCloseDialog = () => {
        setIsDialogOpen(false);
        setEmail("");
        setEmailError("");
    };

    const handlePaymentSubmit = async () => {
        if (!email.trim()) {
            setEmailError("Введите email адрес");
            return;
        }

        if (!validateEmail(email)) {
            setEmailError("Введите корректный email адрес");
            return;
        }

        try {
            setPaymentLoading(true);
            setIsDialogOpen(false);

            const response = await api.post<PaymentResponse>('/payments/create', {
                tariffName: title,
                email: email
            });

            console.log("payment data " + response.data)
            console.log("payment data " + response.data.confirmation)
            if (response.data.confirmation?.confirmation_url) {
                console.log("payment url " + response.data.confirmation?.confirmation_url)
                window.open(response.data.confirmation.confirmation_url, '_blank');
            }
        } catch (error) {
            console.error('Failed to create payment:', error);
        } finally {
            setPaymentLoading(false);
            setEmail("");
        }
    };
    return (
        <Box className="w-[300px] flex flex-col items-center gap-[23px] text-left text-2xl text-[#000] font-[Raleway]">
            <Typography
                className="!m-0 relative z-[1] mq450:text-[19px]"
                variant="inherit"
                variantMapping={{ inherit: "h3" }}
                sx={{ fontWeight: "700" }}
            >
                {title}
            </Typography>
            <Box
                className="w-full h-[550px] rounded-[30px] flex flex-col items-center justify-between text-[#fff] p-8"
                sx={{ backgroundColor: color }}
            >
                <Box className="flex flex-col gap-4 w-full">
                    <Typography
                        className="!m-0 relative z-[1] text-center"
                        variant="inherit"
                        sx={{ fontWeight: "700", fontSize: "25px" }}
                    >
                        Что входит в тариф:
                    </Typography>
                    <Box className="flex flex-col gap-2 w-full" component="ul" sx={{ listStyle: "none", padding: 0, margin: 0 }}>
                        {features.map((feature, index) => (
                            <Typography
                                key={index}
                                component="li"
                                className="relative z-[1]"
                                sx={{ fontSize: "18px", textAlign: "left", paddingLeft: "8px" }}
                            >
                                • {feature}
                            </Typography>
                        ))}
                    </Box>
                </Box>
                <Box className="flex flex-col items-center gap-6">
                    <Box className="flex flex-col items-center gap-2">
                        <Typography
                            className="!m-0 relative z-[1] text-center"
                            variant="inherit"
                            sx={{ fontWeight: "600", fontSize: "25px" }}
                        >
                            Общее количество откликов
                        </Typography>
                        <Typography
                            className="!m-0 relative z-[1] text-center"
                            variant="inherit"
                            sx={{ fontWeight: "700", fontSize: "25px" }}
                        >
                            {totalResponses}
                        </Typography>
                    </Box>
                    <Box sx={{ width: "80%", height: "2px", backgroundColor: "#fff", opacity: 0.5 }} />
                    <Typography
                        className="!m-0 relative z-[1] mq450:text-[22px] text-center"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "700", fontSize: "28px" }}
                    >
                        {price} рублей
                    </Typography>
                    <Button
                        onClick={handleOpenDialog}
                        variant="contained"
                        className="z-[1]"
                        sx={{
                            backgroundColor: "#fcc979",
                            color: "#000",
                            fontWeight: "700",
                            fontSize: "18px",
                            padding: "12px 32px",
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
                                onClick={handlePaymentSubmit}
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
        </Box>
    );
};
export default TariffComponent;
