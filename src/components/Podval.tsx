import type {FunctionComponent} from "react";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router";

export type PodvalType = {
    className?: string;
};

const Podval: FunctionComponent<PodvalType> = ({ className = "" }) => {
    const navigate = useNavigate();

    return (
        <footer
            className={`!mr-[-2px] self-stretch bg-[#000] flex flex-col items-start !pt-[41px] !pb-[38px] !pl-0 !pr-0.5 box-border gap-[39px] max-w-full text-left text-xl text-[#fff] font-[Raleway] mq750:gap-[19px] mq450:!pt-[27px] mq450:!pb-[25px] mq450:box-border ${className}`}
        >
            <Box className="self-stretch h-[376px] relative bg-[#000] hidden" />
            <Box className="self-stretch flex flex-col items-start !pt-0 !pb-px !pl-0 !pr-0 box-border gap-[157px] max-w-full mq750:gap-[78px] mq450:gap-[39px]">
                <Box className="w-[903px] flex items-start !pt-0 !pb-0 !pl-[59px] !pr-[59px] box-border max-w-full mq1050:!pl-[29px] mq1050:!pr-[29px] mq1050:box-border">
                    <Box className="flex-1 flex items-start gap-[73px] max-w-full mq450:gap-[18px] mq1050:gap-9 mq1050:flex-wrap">
                        <Typography
                            className="!m-0 w-[170px] relative inline-block italic text-[#004dff] z-[1] mq750:text-[40px] mq450:text-3xl"
                            variant="inherit"
                            variantMapping={{ inherit: "h2" }}
                            sx={{
                                fontFamily: "'Ralphi Sans Test'",
                                fontWeight: "700",
                                fontSize: "50px",
                            }}
                        >
                            Cadra
                        </Typography>
                        <Box className="flex flex-col items-start !pt-[27px] !pb-0 !pl-0 !pr-5">
                            <Typography
                                className="!m-0 relative z-[1] cursor-pointer mq450:text-base"
                                variant="inherit"
                                variantMapping={{ inherit: "h3" }}
                                sx={{ fontWeight: "400" }}
                                onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Главная
                            </Typography>
                        </Box>
                        <Box className="flex flex-col items-start !pt-[27px] !pb-0 !pl-0 !pr-5">
                            <Typography
                                className="!m-0 relative z-[1] cursor-pointer mq450:text-base"
                                variant="inherit"
                                variantMapping={{ inherit: "h3" }}
                                sx={{ fontWeight: "400" }}
                                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Как это работает
                            </Typography>
                        </Box>
                        <Box className="flex flex-col items-start !pt-[27px] !pb-0 !pl-0 !pr-0">
                            <Typography
                                className="!m-0 relative z-[1] cursor-pointer mq450:text-base"
                                variant="inherit"
                                variantMapping={{ inherit: "h3" }}
                                sx={{ fontWeight: "400" }}
                                onClick={() => document.getElementById('tariffs')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Тарифы
                            </Typography>
                        </Box>
                    </Box>
                </Box>
                <Box className="self-stretch h-px relative border-[#fff] border-solid border-t-[1px] box-border z-[1]" />
            </Box>
            <Box className="w-[1173px] flex items-start justify-center !pt-0 !pb-0 !pl-5 !pr-5 box-border max-w-full">
                <Box className="flex items-start gap-14 max-w-full mq750:gap-7 mq1050:flex-wrap">
                    <Box className="flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-[11px]">
                        <Typography
                            className="!m-0 relative z-[1] mq450:text-base"
                            variant="inherit"
                            variantMapping={{ inherit: "h3" }}
                            sx={{ fontWeight: "400" }}
                        >
                            © 2025 Cadra. All rights reserved
                        </Typography>
                    </Box>
                    <Typography
                        className="!m-0 relative [text-decoration:underline] z-[1] cursor-pointer mq450:text-base"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "400" }}
                        onClick={() => navigate("/info/oferta")}
                    >
                        Оферта на оказание услуг
                    </Typography>
                    <Typography
                        className="!m-0 relative [text-decoration:underline] z-[1] mq450:text-base"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "400" }}
                        onClick={() => navigate("/info/policy")}
                    >
                        Политика конфидициальности
                    </Typography>
                </Box>
            </Box>
        </footer>
    );
};

export default Podval;
