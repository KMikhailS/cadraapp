import type {FunctionComponent} from "react";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router";

export type FrameComponent7Type = {
    className?: string;
};

const PodvalMobile: FunctionComponent<FrameComponent7Type> = ({
                                                                     className = "",
                                                                 }) => {
    const navigate = useNavigate();

    return (
        <footer
            className={`self-stretch h-[477px] flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-0 box-border max-w-full text-left text-[50px] text-[#004dff] font-['Ralphi_Sans_Test'] ${className}`}
        >
            <Box className="self-stretch h-[477px] bg-[#000] flex flex-col items-start !pt-[22px] !pb-10 !pl-[37px] !pr-[37px] box-border gap-[91px] max-w-full">
                <Box className="w-[393px] h-[477px] relative bg-[#000] hidden max-w-full" />
                <Box className="w-[170px] flex flex-col items-start gap-[30px]">
                    <Typography
                        className="!m-0 self-stretch h-[77px] relative inline-block italic z-[1]"
                        variant="inherit"
                        variantMapping={{ inherit: "h1" }}
                        sx={{ fontWeight: "700" }}
                    >
                        Cadra
                    </Typography>
                    <Box className="flex flex-col items-start gap-[23px] text-base text-[#fff] font-[Raleway]">
                        <div
                            className="relative [text-decoration:underline] z-[1] cursor-pointer"
                            onClick={() => {
                                document.getElementById('component3-mobile')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            Главная
                        </div>
                        <div
                            className="relative [text-decoration:underline] z-[1] cursor-pointer"
                            onClick={() => {
                                document.getElementById('how-it-works-mobile')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            Как это работает
                        </div>
                        <div
                            className="relative [text-decoration:underline] z-[1] cursor-pointer"
                            onClick={() => {
                                document.getElementById('tarifs-mobile')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            Тарифы
                        </div>
                    </Box>
                </Box>
                <Box className="flex flex-col items-start gap-10 text-base text-[#fff] font-[Raleway]">
                    <div className="h-[19px] relative flex items-center z-[1]">
                        © 2025 Cadra. All rights reserved
                    </div>
                    <Box className="flex flex-col items-start gap-[17px]">
                        <div
                            className="relative [text-decoration:underline] z-[1] cursor-pointer"
                            onClick={() => navigate("/info/oferta")}
                        >
                            Оферта на оказание услуг
                        </div>
                        <div className="relative [text-decoration:underline] z-[1] cursor-pointer"
                            onClick={() => navigate("/info/policy")}
                        >
                            Политика конфидициальности
                        </div>
                    </Box>
                </Box>
            </Box>
            <Box className="self-stretch h-px relative border-[#fff] border-solid border-t-[1px] box-border z-[1] !mt-[-189px]" />
        </footer>
    );
};

export default PodvalMobile;
