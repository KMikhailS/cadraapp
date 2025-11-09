import type {FunctionComponent} from "react";
import { Typography, Box, Button } from "@mui/material";
import {useNavigate} from "react-router";
import {AuthService} from "../../services/auth.service.ts";

export type HowItWorksType = {
    className?: string;
};

const HowItWorks = ({ className = "" }: HowItWorksType) => {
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
        <section
            className={`self-stretch flex items-center justify-center !pt-6 !pb-[23px] !pl-[35px] !pr-[35px] box-border max-w-full text-left text-xl text-[#000] font-[Raleway] ${className}`}
        >
            <Box className="flex-1 flex flex-col items-center gap-[43px] max-w-full">
                <Box id="how-it-works-mobile" className="w-full flex items-center justify-center !pt-0 !pb-0 !pl-0 !pr-0">
                    <Typography
                        className="!m-0 relative"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "700" }}
                    >
                        Как работает сервис?
                    </Typography>
                </Box>

                {/* Контейнер для всех трех карточек с одинаковым gap */}
                <Box className="flex flex-col items-center gap-8 max-w-full">

                    {/* Карточка 1: Войдите через hh.ru */}
                    <Box className="w-[323px] h-[290px] shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 flex flex-col justify-between !pt-[18px] !pb-0 !pl-[17px] !pr-[17px] box-border max-w-full">
                        <Box className="w-[323px] h-[290px] relative shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 hidden max-w-full" />
                        <Box className="flex flex-col gap-3 z-[1]">
                            <Typography
                                className="!m-0 relative"
                                variant="inherit"
                                variantMapping={{ inherit: "h3" }}
                                sx={{ fontWeight: "700" }}
                            >
                                Войдите через hh.ru
                            </Typography>
                            <div className="relative text-base font-light flex items-center">
                                Войдите через hh.ru и пользуйтесь без ограничений.
                                <br />
                                Мы официальный партнёр hh.ru — никаких рисков и блокировок.
                            </div>
                        </Box>
                        <Box className="self-stretch flex items-end !pt-0 !pb-0 !pl-0 !pr-0">
                            <Box className="flex justify-center text-gray-02-10 w-full">
                                <Box className="h-[111px] w-[248px] relative shadow-[0px_0px_2px_rgba(0,_0,_0,_0.25)] rounded-t-[15px] rounded-b-none bg-gray-02-10 z-[1] flex items-center justify-center">
                                    <Box className="absolute top-[0px] left-[0px] shadow-[0px_0px_2px_rgba(0,_0,_0,_0.25)] rounded-t-[15px] rounded-b-none bg-gray-02-10 w-full h-full hidden" />
                                    <Button
                                        onClick={handleFindJobClick}
                                        className="!pt-[9px] !pb-2.5 !pl-[60px] !pr-[53px] z-[2]"
                                        disableElevation
                                        variant="contained"
                                        sx={{
                                            textTransform: "none",
                                            color: "#000",
                                            fontSize: "28",
                                            background: "#8ee800",
                                            borderRadius: "9px",
                                            "&:hover": { background: "#8ee800" },
                                            width: 178,
                                            height: 42,
                                        }}
                                    >
                                        Войти
                                    </Button>
                                    <Box className="absolute top-[5px] left-[192px] w-[49px] h-[49px]">
                                        <Box className="absolute top-[0px] left-[0px] shadow-[0px_-1px_2px_rgba(0,_0,_0,_0.25)] rounded-[50%] bg-[#ff0000] w-full h-full z-[3]" />
                                        <Typography
                                            className="!m-0 absolute top-[13px] left-[12px] inline-block min-w-[25px] z-[4]"
                                            variant="inherit"
                                            variantMapping={{ inherit: "h3" }}
                                            sx={{ fontWeight: "700" }}
                                        >
                                            hh
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Box>

                    {/* Карточка 2: ИИ подберет вакансии */}
                    <Box className="w-[323px] h-[290px] shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 flex flex-col justify-between !pt-[15px] !pb-0 !pl-[22px] !pr-[11px] box-border max-w-full">
                        <Box className="w-[323px] h-[290px] relative shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 hidden max-w-full" />
                        <Box className="self-stretch flex flex-col items-start gap-3 z-[1]">
                            <Typography
                                className="!m-0 relative"
                                variant="inherit"
                                variantMapping={{ inherit: "h3" }}
                                sx={{ fontWeight: "700" }}
                            >{`ИИ подберет вакансии `}</Typography>
                            <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-px !pr-0 text-sm">
                                <div className="flex-1 relative font-light whitespace-pre-wrap inline-block">
                                    ИИ проанализирует ваше резюме и подберёт релевантные вакансии.
                                    <br />
                                    Можно всё настроить самому по зарплате, опыту, графику, формату
                                    и ключевым словам.
                                </div>
                            </Box>
                        </Box>
                        <Box className="self-stretch flex items-end !pt-0 !pb-0 !pl-0 !pr-0">
                            <Box className="h-[111px] flex justify-center !pt-0 !pb-0 !pl-0 !pr-0 box-border w-full">
                                <Box className="w-[248px] shadow-[0px_0px_2px_rgba(0,_0,_0,_0.25)] rounded-t-[15px] rounded-b-none bg-gray-02-10 flex flex-col items-start !pt-[7px] !pb-1.5 !pl-2 !pr-1.5 box-border relative gap-1.5 z-[2]">
                                    <Box className="w-[248px] h-[111px] relative shadow-[0px_0px_2px_rgba(0,_0,_0,_0.25)] rounded-t-[15px] rounded-b-none bg-gray-02-10 hidden z-[0]" />
                                    <Box className="w-32 h-[7px] absolute !!m-[0 important] top-[33px] right-[17px] rounded-[10px] bg-[#efefef] z-[3]" />
                                    <Box className="self-stretch flex items-end justify-between gap-5">
                                        <Box className="w-20 flex flex-col items-start gap-[4.5px]">
                                            <Typography
                                                className="!m-0 relative z-[3]"
                                                variant="inherit"
                                                variantMapping={{ inherit: "h3" }}
                                                sx={{ fontWeight: "700" }}
                                            >
                                                Резюме
                                            </Typography>
                                            <Box className="self-stretch h-[7px] relative rounded-[10px] bg-[#cdf590] z-[3]" />
                                            <Box className="w-[34px] h-[7px] relative rounded-[10px] bg-[#efefef] z-[3]" />
                                        </Box>
                                        <Box className="w-[99px] flex flex-col items-start justify-end !pt-0 !pb-[3px] !pl-0 !pr-0 box-border">
                                            <Box className="self-stretch flex items-start justify-between gap-5">
                                                <img
                                                    className="h-8 w-8 relative z-[4]"
                                                    alt=""
                                                    src="/images/star.png"
                                                />
                                                <img
                                                    className="h-8 w-8 relative z-[4]"
                                                    alt=""
                                                    src="/images/star.png"
                                                />
                                            </Box>
                                        </Box>
                                    </Box>
                                    <Box className="w-[137px] h-[7px] absolute !!m-[0 important] top-[46px] right-[11px] rounded-[10px] bg-[#efefef] z-[3]" />
                                    <Box className="w-[229px] h-[7px] relative rounded-[10px] bg-[#efefef] z-[3]" />
                                    <Box className="self-stretch h-[7px] relative rounded-[10px] bg-[#cdf590] z-[3]" />
                                    <Box className="w-[229px] h-[7px] relative rounded-[10px] bg-[#efefef] z-[3]" />
                                    <Box className="w-[49px] h-8 absolute !!m-[0 important] top-[33px] left-[54px]">
                                        <Box className="absolute top-[13px] left-[0px] rounded-[10px] bg-[#efefef] w-[34px] h-[7px] z-[3]" />
                                        <img
                                            className="absolute top-[0px] left-[17px] w-8 h-8 z-[4]"
                                            alt=""
                                            src="/images/star.png"
                                        />
                                    </Box>
                                    <img
                                        className="w-8 h-8 absolute !!m-[0 important] bottom-[7px] left-[26px] z-[4]"
                                        loading="lazy"
                                        alt=""
                                        src="/images/star.png"
                                    />
                                    <img
                                        className="w-8 h-8 absolute !!m-[0 important] right-[40px] bottom-[6px] z-[4]"
                                        alt=""
                                        src="/images/star.png"
                                    />
                                    <Box className="self-stretch h-[7px] relative rounded-[10px] bg-[#cdf590] z-[3]" />
                                    <img
                                        className="w-8 h-8 absolute !!m-[0 important] bottom-[20px] left-[107px] z-[4]"
                                        alt=""
                                        src="/images/star.png"
                                    />
                                </Box>
                            </Box>
                        </Box>
                    </Box>

                    {/* Карточка 3: Отправим отклики за вас */}
                    <Box className="w-[323px] h-[280px] shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 flex flex-col justify-between !pt-[21px] !pb-0 !pl-[18px] !pr-[22px] box-border max-w-full">
                        <Box className="w-[323px] h-[280px] relative shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 hidden max-w-full" />
                        <Box className="self-stretch flex flex-col items-start gap-[15px] z-[1]">
                            <Typography
                                className="!m-0 relative"
                                variant="inherit"
                                variantMapping={{ inherit: "h3" }}
                                sx={{ fontWeight: "700" }}
                            >
                                Отправим отклики за вас
                            </Typography>
                            <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-[7px] !pr-0 text-sm">
                                <div className="flex-1 relative font-light inline-block">
                                    Вы больше не тратите время на отклики. Cadra отправляет до 200
                                    заявок в день, адаптирует резюме, пишет письма и показывает
                                    результат
                                </div>
                            </Box>
                        </Box>
                        <Box className="self-stretch flex items-end justify-center !pt-0 !pb-0 !pl-0 !pr-0">
                            <Box className="w-full max-w-[249px] h-[89px] shadow-[0px_0px_2px_rgba(0,_0,_0,_0.25)] rounded-t-[15px] rounded-b-none bg-gray-02-10 flex flex-col items-start !pt-[11px] !pb-[9px] !pl-0 !pr-0 box-border relative gap-[9.5px] z-[1]">
                                <Box className="self-stretch h-[89px] relative shadow-[0px_0px_2px_rgba(0,_0,_0,_0.25)] rounded-t-[15px] rounded-b-none bg-gray-02-10 hidden z-[0]" />
                                <Box className="flex items-start !pt-0 !pb-0 !pl-[11px] !pr-[11px]">
                                    <Typography
                                        className="!m-0 relative z-[2]"
                                        variant="inherit"
                                        variantMapping={{ inherit: "h3" }}
                                        sx={{ fontWeight: "700" }}
                                    >
                                        Статистика
                                    </Typography>
                                </Box>
                                <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-px !pr-0">
                                    <Box className="h-0.5 flex-1 relative rounded-[10px] bg-[#efefef] z-[2]" />
                                </Box>
                                <Box className="self-stretch h-0.5 relative rounded-[10px] bg-[#efefef] z-[2]" />
                                <Box className="self-stretch h-0.5 relative rounded-[10px] bg-[#efefef] z-[2]" />
                                <Box className="self-stretch h-0.5 relative rounded-[10px] bg-[#efefef] z-[2]" />
                                <Box className="w-[34px] h-[22px] absolute !!m-[0 important] bottom-[0px] left-[62px] rounded-t-[5px] rounded-b-none bg-[#ff0000] z-[3]" />
                                <Box className="w-[34px] h-11 absolute !!m-[0 important] bottom-[0px] left-[106px] rounded-t-[5px] rounded-b-none bg-[#004dff] z-[3]" />
                                <Box className="w-[34px] h-[68px] absolute !!m-[0 important] bottom-[0px] left-[150px] rounded-t-[5px] rounded-b-none bg-[#8ee800] z-[3]" />
                            </Box>
                        </Box>
                    </Box>

                </Box>
            </Box>
        </section>
    );
};

export default HowItWorks as FunctionComponent<HowItWorksType>;
