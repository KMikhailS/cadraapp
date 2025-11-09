import type {FunctionComponent} from "react";
import { Typography, Button, Box } from "@mui/material";
import Component3 from "./Component3.tsx";
import FrameComponent from "./FrameComponent.tsx";
import ManualContainer from "./ManualContainer.tsx";
import HowItWorks from "./HowItWorks.tsx";
import AiSuggestions from "./AiSuggestions.tsx";
import OfferBlock from "./OfferBlock.tsx";
import QuestionsLayout from "./QuestionsLayout.tsx";
import ActionZone from "./ActionZone.tsx";
import TestimonialsView from "./TestimonialsView.tsx";
import PodvalMobile from "./PodvalMobile.tsx";
import TarifsMobile from "./TarifsMobile.tsx";
import {useNavigate} from "react-router";
import {AuthService} from "../../services/auth.service.ts";

const GeneralPage1 = () => {
    const navigate = useNavigate();

    const handleFindJobClick = () => {
        const hhRedirectUrl = AuthService.loginWithHH()
        if (hhRedirectUrl === "") {
            navigate('/search');
        } else {
            window.location.href = hhRedirectUrl;
        }
    };
    return (
        <Box className="w-full relative bg-gray-02-10 overflow-hidden flex flex-col items-center !pt-[22px] !pb-0 !pl-0 !pr-0 box-border gap-[35px] leading-[normal] tracking-[normal] text-left text-[32px] text-[#000] font-[Raleway]">
            <Box className="self-stretch flex items-start justify-between !pt-0 !pb-0 !pl-[26px] !pr-[8px] box-border max-w-full text-[#004dff] font-['Ralphi_Sans_Test']">
                <Typography
                    className="!m-0 self-stretch w-[109px] relative inline-block italic"
                    variant="inherit"
                    variantMapping={{ inherit: "h2" }}
                    sx={{ fontWeight: "700" }}
                >
                    Cadra
                </Typography>
                <Box className="flex flex-col items-end !pt-2.5 !pb-0 !pl-0 !pr-0">
                    <Button
                        onClick={handleFindJobClick}
                        className="h-[29px] !pt-[5px] !pb-[5px] !pl-[30px] !pr-[29px] box-border"
                        disableElevation
                        variant="contained"
                        sx={{
                            textTransform: "none",
                            color: "#fff",
                            fontSize: "16",
                            background: "#004dff",
                            borderRadius: "20px",
                            "&:hover": { background: "#004dff" },
                            height: 29,
                        }}
                    >
                        Вход
                    </Button>
                </Box>
            </Box>
            <Component3 />
            <section className="self-stretch flex items-start !pt-0 !pb-[23px] !pl-9 !pr-[21px] text-left text-xl text-[#000] font-[Raleway]">
                <Box className="flex-1 flex flex-col items-center gap-[22px]">
                    <Box className="w-full flex items-center justify-center !pt-0 !pb-0 !pl-0 !pr-0 box-border">
                        <Typography
                            className="!m-0 relative text-center"
                            variant="inherit"
                            variantMapping={{ inherit: "h3" }}
                            sx={{ fontWeight: "700" }}
                        >
                            Работа найдётся быстрее.
                        </Typography>
                    </Box>
                    <div className="w-[310px] h-[57px] relative text-base font-medium flex items-center text-center">
                        Cadra отправляет отклики мгновенно
                        <br />и пишет письма, которые выделяют вас
                        <br />
                        среди других.
                    </div>
                </Box>
            </section>
            <FrameComponent />
            <Box className="self-stretch h-[79px] flex items-center justify-center !pt-0 !pb-[3px] !pl-9 !pr-[21px] box-border text-base">
                <div className="w-[310px] relative font-medium flex items-center text-center">
                    Без автоматического подбора уходит до 4 часов в день на бесполезные
                    отклики и мимо проходят лучшие вакансии.
                </div>
            </Box>
            <ManualContainer
                statsValuesProp="Откликов в день"
                statsValuesProp1="Офферов "
                statsValuesStatDivider="10"
                statsValuesStatDivider1="0"
                statsValuesPadding1="7px 17px 19px"
                statsValuesGap1="1px"
            />
            <HowItWorks />
            <AiSuggestions />
            <OfferBlock />
            <section id="tarifs-mobile"  className="self-stretch">
                <TarifsMobile/>
            </section>
            <TestimonialsView
                prop="ЕС"
                prop1="ОП"
                prop12="Ольга Петрова"
                cadra="Для меня Cadra стала настоящим спасением. В день уходит до 200 откликов, я ничего не делаю вручную. Статистика наглядная — видно, где был отклик, где ответили, какие вакансии сработали лучше."
                cadra1="Я творческий человек и терпеть не могу рутину. Cadra избавила меня от необходимости заполнять бесконечные формы и рассылать отклики вручную. Теперь сервис делает всё за меня, а я могу сосредоточиться на проектах. Уже получила три приглашения на собеседование за неделю."
                boxPadding1="19px 20px 37px 25px"
                boxGap1="23px"
                ellipseBoxBackgroundColor1="#0088ff"
                cadraHeight1="78px"
            />
            <Box className="w-full flex items-center justify-center !pt-0 !pb-5 !pl-9 !pr-[21px] text-xl">
                <Typography
                    className="!m-0 relative text-center"
                    variant="inherit"
                    variantMapping={{ inherit: "h3" }}
                    sx={{ fontWeight: "700" }}
                >
                    Вопросы и ответы
                </Typography>
            </Box>
            <QuestionsLayout />
            <ActionZone />
            <PodvalMobile/>
        </Box>
    );
};

export default GeneralPage1 as FunctionComponent;
