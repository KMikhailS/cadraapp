import type {FunctionComponent} from "react";
import { Box, Typography, Button } from "@mui/material";
import {useNavigate} from "react-router";
import {AuthService} from "../services/auth.service.ts";

export type Navigator1Type = {
    className?: string;
};

const Header: FunctionComponent<Navigator1Type> = ({ className = "" }) => {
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
        <header
            className={`self-stretch h-[111px] bg-[#fff] flex items-start justify-between !pt-[17px] !pb-[17px] !pl-[65px] !pr-[85px] box-border gap-5 top-[0] z-[99] sticky max-w-full text-left text-[50px] text-[#004dff] font-['Ralphi_Sans_Test'] mq750:!pl-8 mq750:!pr-[42px] mq750:box-border mq450:!pr-5 mq450:box-border ${className}`}
        >
            <Box className="h-[111px] w-[1440px] relative bg-[#fff] hidden max-w-full" />
            <Box className="self-stretch flex items-start gap-[216px] max-w-full mq450:gap-[54px] mq1050:gap-[108px]">
                <Typography
                    className="!m-0 self-stretch w-[170px] relative inline-block italic z-[1]"
                    variant="inherit"
                    variantMapping={{ inherit: "h2" }}
                    sx={{ fontWeight: "700" }}
                >
                    Cadra
                </Typography>
                <Box className="flex-1 flex flex-col items-start !pt-6 !pb-0 !pl-0 !pr-0 box-border max-w-full text-2xl text-[#000] font-[Raleway]">
                    <Box className="self-stretch flex items-start gap-[61px] max-w-full mq750:gap-[30px]">
                        <Typography
                            className="!m-0 relative z-[1] cursor-pointer"
                            variant="inherit"
                            variantMapping={{ inherit: "h3" }}
                            sx={{ fontWeight: "600" }}
                            onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Главная
                        </Typography>
                        <Box className="flex-1 flex items-start gap-[38px] max-w-full mq450:gap-[19px] mq1050:hidden">
                            <Typography
                                className="!m-0 relative z-[1] cursor-pointer"
                                variant="inherit"
                                variantMapping={{ inherit: "h3" }}
                                sx={{ fontWeight: "600" }}
                                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Как это работает
                            </Typography>
                            <Typography
                                className="!m-0 relative z-[1] cursor-pointer"
                                variant="inherit"
                                variantMapping={{ inherit: "h3" }}
                                sx={{ fontWeight: "600" }}
                                onClick={() => document.getElementById('tariffs')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Тарифы
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>
            <Box className="flex flex-col items-start !pt-2 !pb-0 !pl-0 !pr-0">
                <Button
                    onClick={handleFindJobClick}
                    className="self-stretch h-[60px] !pt-4 !pb-4 !pl-[51px] !pr-[51px] box-border z-[1]"
                    disableElevation
                    variant="contained"
                    sx={{
                        textTransform: "none",
                        color: "#fff",
                        fontSize: "20px",
                        fontFamily: "Raleway",
                        fontWeight: 600,
                        background: "#004dff",
                        borderRadius: "10px",
                        "&:hover": { background: "#004dff" },
                        height: 60,
                    }}
                >
                    Вход
                </Button>
            </Box>
        </header>
    );
};

export default Header;
