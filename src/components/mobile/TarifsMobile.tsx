import type {FunctionComponent} from "react";
import { Typography, Box } from "@mui/material";
import TariffComponentMobile from "./TariffComponentMobile";

export type FrameComponent6Type = {
    className?: string;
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

                {/*<Box*/}
                {/*    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-[15px]"*/}
                {/*    sx={{*/}
                {/*        background: "linear-gradient(135deg, #ff6b35 0%, #ff8c42 50%, #ffa600 100%)",*/}
                {/*        border: "2px solid #000",*/}
                {/*        boxShadow: "0 6px 12px rgba(0, 0, 0, 0.3)"*/}
                {/*    }}*/}
                {/*>*/}
                {/*    <Typography*/}
                {/*        className="!m-0 text-center"*/}
                {/*        variant="inherit"*/}
                {/*        sx={{*/}
                {/*            fontWeight: "700",*/}
                {/*            fontSize: "18px",*/}
                {/*            color: "#000",*/}
                {/*            textShadow: "1px 1px 2px rgba(255, 255, 255, 0.3)",*/}
                {/*            lineHeight: "1.3"*/}
                {/*        }}*/}
                {/*    >*/}
                {/*        🎃 Страшные скидки -70% 🎃*/}
                {/*    </Typography>*/}
                {/*</Box>*/}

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
    );
};

export default TarifsMobile;
