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
        <Box className="w-full relative bg-gray-02-10 overflow-hidden flex flex-col items-start !pt-[22px] !pb-0 !pl-0 !pr-0 box-border gap-[35px] leading-[normal] tracking-[normal] text-left text-[32px] text-[#000] font-[Raleway]">
            <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-[26px] !pr-[25px] box-border max-w-full text-[#004dff] font-['Ralphi_Sans_Test']">
                <Box className="self-stretch h-[49px] flex items-start justify-between gap-5">
                    <Typography
                        className="!m-0 self-stretch w-[109px] relative inline-block italic"
                        variant="inherit"
                        variantMapping={{ inherit: "h2" }}
                        sx={{ fontWeight: "700" }}
                    >
                        Cadra
                    </Typography>
                    <Box className="flex flex-col items-start !pt-2.5 !pb-0 !pl-0 !pr-0">
                        <Button
                            onClick={handleFindJobClick}
                            className="self-stretch h-[29px] !pt-[5px] !pb-[5px] !pl-[30px] !pr-[29px] box-border"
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
            </Box>
            <Component3 />
            <section className="self-stretch flex items-start !pt-0 !pb-[23px] !pl-[42px] !pr-[41px] text-left text-xl text-[#000] font-[Raleway]">
                <Box className="flex-1 flex flex-col items-start gap-[22px]">
                    <Box className="self-stretch h-[23px] flex items-start !pt-0 !pb-0 !pl-[23px] !pr-6 box-border">
                        <Typography
                            className="!m-0 self-stretch relative flex items-center"
                            variant="inherit"
                            variantMapping={{ inherit: "h3" }}
                            sx={{ fontWeight: "700" }}
                        >
                            Работа найдётся быстрее.
                        </Typography>
                    </Box>
                    <div className="w-[310px] h-[57px] relative text-base font-medium flex items-center">
                        Cadra отправляет отклики мгновенно
                        <br />и пишет письма, которые выделяют вас
                        <br />
                        среди других.
                    </div>
                </Box>
            </section>
            <FrameComponent />
            <Box className="self-stretch h-[79px] flex items-start !pt-0 !pb-[3px] !pl-[50px] !pr-[33px] box-border text-base">
                <div className="self-stretch w-[310px] relative font-medium flex items-center shrink-0">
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
                prop21="/51.svg"
                cadra="Для меня Cadra стала настоящим спасением. В день уходит до 200 откликов, я ничего не делаю вручную. Статистика наглядная — видно, где был отклик, где ответили, какие вакансии сработали лучше."
                cadra1="Я творческий человек и терпеть не могу рутину. Cadra избавила меня от необходимости заполнять бесконечные формы и рассылать отклики вручную. Теперь сервис делает всё за меня, а я могу сосредоточиться на проектах. Уже получила три приглашения на собеседование за неделю."
                boxPadding1="19px 20px 37px 25px"
                boxGap1="23px"
                ellipseBoxBackgroundColor1="#0088ff"
                cadraHeight1="78px"
            />
            <Box className="flex items-start !pt-0 !pb-5 !pl-[106px] !pr-[105px] text-xl">
                <Typography
                    className="!m-0 relative"
                    variant="inherit"
                    variantMapping={{ inherit: "h3" }}
                    sx={{ fontWeight: "700" }}
                >
                    Вопросы и ответы
                </Typography>
            </Box>
            <QuestionsLayout
                prop="Какие фильтры можно задать при создании поиска?"
                prop1="В чём разница между автооткликами Cadra и hh.ru?"
                hhru={`Сервис поддерживает фильтры hh.ru — регион, зарплату, ключевые слова и другие. Выдача совпадает с hh.ru. Можно задать разные сопроводительные письма и использовать ИИ-подбор вакансий.
Резюме берутся с hh.ru.`}
                hhru1="Cadra позволяет отправлять до 200 откликов в день вместо 10 на hh.ru. Отклики выглядят как ручные — без отметки «автоматический»."
                boxPadding1="9px 18px 33px 20px"
                boxGap1="26px"
            />
            <ActionZone />
            <PodvalMobile/>
            {/*<Component4 />*/}
        </Box>
    );
};

export default GeneralPage1 as FunctionComponent;
