import {type FunctionComponent, useState} from "react";
import { Typography, Box, Button } from "@mui/material";
import api from "../../services/api.ts";
import type {PaymentResponse} from "../../types/auth.types.ts";

type TariffComponentProps = {
    title: string;
    price: number;
    color: string;
    features: string[];
    totalResponses?: number;
}

const TariffComponentMobile: FunctionComponent<TariffComponentProps> = ({
    title,
    price,
    color,
    features,
    totalResponses
}) => {
    const [paymentLoading, setPaymentLoading] = useState(false);

    const handleExtendTariff = async (tariffName: string) => {
        try {
            setPaymentLoading(true);
            const response = await api.post<PaymentResponse>('/payments/create', {
                tariffName: tariffName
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
        }
    };

    return (
        <Box className={`w-full max-w-[350px] min-h-[330px] rounded-[30px] bg-[#fff] border-solid border-[1px] box-border flex flex-col items-start justify-between !pt-[20px] !pb-[25px] !px-[20px] gap-[16px]`}
             sx={{borderColor: color}}>
            <Box className="w-full flex items-center justify-center">
                <Box className="flex flex-col items-center gap-[3px]">
                    <Typography
                        className="!m-0 relative text-center"
                        variant="inherit"
                        variantMapping={{inherit: "h3"}}
                        sx={{fontWeight: "700", letterSpacing: "0.3px", fontSize: "24px", color: color}}
                    >
                        {title}
                    </Typography>
                    <Typography
                        className="!m-0 relative"
                        variant="inherit"
                        variantMapping={{inherit: "p"}}
                        sx={{fontWeight: "400", letterSpacing: "0.3px", fontSize: "20px", color: "#000"}}
                    >
                        {price} ₽
                    </Typography>
                </Box>
            </Box>
            <Box className="w-full flex flex-col items-start gap-2">
                {features.map((feature, index) => (
                    <Box key={index} className="flex items-start gap-2 w-full">
                        <Typography
                            className="!m-0 relative"
                            variant="inherit"
                            variantMapping={{inherit: "span"}}
                            sx={{fontWeight: "700", letterSpacing: "0.3px", fontSize: "15px", color: color, minWidth: "8px"}}
                        >
                            •
                        </Typography>
                        <Typography
                            className="!m-0 relative flex-1 text-left"
                            variant="inherit"
                            variantMapping={{inherit: "p"}}
                            sx={{fontWeight: "400", letterSpacing: "0.3px", fontSize: "15px", color: "#000", lineHeight: "1.4"}}
                        >
                            {feature}
                        </Typography>
                    </Box>
                ))}
            </Box>
            <Box className="w-full flex flex-col items-center gap-3">
                <Typography
                    className="!m-0 relative text-center"
                    variant="inherit"
                    variantMapping={{inherit: "p"}}
                    sx={{fontWeight: "600", letterSpacing: "0.3px", fontSize: "20px", color: "#000"}}
                >
                    Всего откликов: {totalResponses}
                </Typography>
                <Button
                    onClick={() => handleExtendTariff(title)}
                    variant="contained"
                    className="z-[1]"
                    sx={{
                        backgroundColor: "#fcc979",
                        color: "#000",
                        fontWeight: "700",
                        fontSize: "15px",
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
    );
};

export default TariffComponentMobile;
