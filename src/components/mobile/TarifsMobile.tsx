import {type FunctionComponent, useState} from "react";
import { Typography, Box, Button } from "@mui/material";
import api from "../../services/api.ts";
import type {PaymentResponse} from "../../types/auth.types.ts";

export type FrameComponent6Type = {
    className?: string;
};

type TariffComponentProps = {
    title: string;
    price: number;
    color: string;
    features: string[];
    totalResponses: number;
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
        <Box className="w-full max-w-[305px] flex flex-col items-center gap-[23px] text-left text-2xl text-[#000] font-[Raleway]">
            <Typography
                className="!m-0 relative z-[1] mq450:text-[19px]"
                variant="inherit"
                variantMapping={{ inherit: "h3" }}
                sx={{ fontWeight: "700" }}
            >
                {title}
            </Typography>
            <Box
                className="w-full h-[425px] rounded-[30px] flex flex-col items-center justify-between text-[#fff] p-8"
                sx={{ backgroundColor: color }}
            >
                <Box className="flex flex-col gap-4 w-full">
                    <Typography
                        className="!m-0 relative z-[1] text-center"
                        variant="inherit"
                        sx={{ fontWeight: "700", fontSize: "22px" }}
                    >
                        Что входит в тариф:
                    </Typography>
                    <Box className="flex flex-col gap-2 w-full" component="ul" sx={{ listStyle: "none", padding: 0, margin: 0 }}>
                        {features.map((feature, index) => (
                            <Typography
                                key={index}
                                component="li"
                                className="relative z-[1]"
                                sx={{ fontSize: "15px", textAlign: "left", paddingLeft: "8px" }}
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
                            sx={{ fontWeight: "600", fontSize: "22px" }}
                        >
                            Общее количество откликов
                        </Typography>
                        <Typography
                            className="!m-0 relative z-[1] text-center"
                            variant="inherit"
                            sx={{ fontWeight: "700", fontSize: "22px" }}
                        >
                            {totalResponses}
                        </Typography>
                    </Box>
                    <Box sx={{ width: "80%", height: "2px", backgroundColor: "#fff", opacity: 0.5 }} />
                    <Typography
                        className="!m-0 relative z-[1] mq450:text-[22px] text-center"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "700", fontSize: "25px" }}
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
        </Box>
    );
};

const TarifsMobile: FunctionComponent<FrameComponent6Type> = ({
    className = "",
}) => {
    return (
        <section
            className={`self-stretch flex items-start !pt-0 !pb-[27px] !pl-9 !pr-[21px] box-border max-w-full text-left text-[32px] text-[#000] font-[Raleway] ${className}`}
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
        </section>
    );
};

export default TarifsMobile;
