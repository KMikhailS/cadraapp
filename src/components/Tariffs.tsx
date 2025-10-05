import {type FunctionComponent, useState} from "react";
import { Box, Typography, Button } from "@mui/material";
import api from "../services/api.ts";
import type {PaymentResponse} from "../types/auth.types.ts";

export type FrameComponentType = {
    className?: string;
};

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
                        onClick={() => handleExtendTariff(title)}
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
                            className="fixed inset-0 z- flex items-center justify-center bg-black/40 backdrop-blur-[1px]"
                            role="dialog"
                            aria-modal="true"
                        >
                            <div className="flex flex-col items-center gap-4 rounded-xl bg-white p-6 shadow-xl">
                                <div className="h-10 w-10 rounded-full border-4 border-neutral-200 border-t-neutral-600 animate-spin" />
                                <div className="text-base font-medium text-neutral-800">
                                    Создание платежа
                                </div>
                            </div>
                        </div>
                    )}
                </Box>
            </Box>
        </Box>
    );
};

const Tariffs: FunctionComponent<FrameComponentType> = ({
    className = "",
}) => {
    return (
        <main
            id="tariffs"
            className={`self-stretch h-[1164px] flex items-start justify-center !pt-0 !pb-[234px] !pl-0 !pr-0 box-border max-w-full mq750:!pb-[99px] mq750:box-border mq1225:!pb-[152px] mq1225:box-border ${className}`}
        >
            <Box className="w-full max-w-[1440px] bg-[#fff] flex flex-col items-center !pt-[79px] !pb-[82px] !pl-24 !pr-24 box-border gap-[93px] mq750:!pl-12 mq750:!pr-12 mq450:!pl-5 mq450:!pr-5 mq450:!pt-[33px] mq450:!pb-[34px] mq450:gap-[46px] mq1050:!pt-[51px] mq1050:!pb-[53px]">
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
                        price={300}
                        color="#34c759"
                        totalResponses={200}
                        features={[
                            "50 откликов в день",
                            "подбор вакансий под резюме",
                            "действителен 14 дней"
                        ]}
                    />

                    <TariffComponent
                        title="Продвинутый"
                        price={600}
                        color="#0088ff"
                        totalResponses={500}
                        features={[
                            "100 откликов в день",
                            "генерация и добавление сопроводительных писем",
                            "действителен 30 дней"
                        ]}
                    />

                    <TariffComponent
                        title="Премиум"
                        price={900}
                        color="#000"
                        totalResponses={1500}
                        features={[
                            "200 откликов в день",
                            "генерация и добавление сопроводительных писем",
                            "действителен 60 дней"
                        ]}
                    />
                </Box>
            </Box>
        </main>
    );
};

export default Tariffs;
