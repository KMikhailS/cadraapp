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
            className={`self-stretch h-[111px] bg-[#fff] top-[0] z-[99] sticky flex items-center justify-center ${className}`}
        >
            <Box className="w-full max-w-[1310px] h-full grid grid-cols-3 items-center mq1050:!px-8 mq450:!px-5">
                {/* Left: Cadra logo */}
                <Box className="flex justify-start">
                    <Typography
                        className="!m-0 relative inline-block italic z-[1]"
                        variant="inherit"
                        variantMapping={{ inherit: "h2" }}
                        sx={{
                            fontWeight: "700",
                            fontSize: "35px",//70
                            color: "#004dff",
                            fontFamily: "Ralphi Sans Test"
                        }}
                    >
                        Cadra
                    </Typography>
                </Box>

                {/* Center: Navigation */}
                <Box className="flex justify-center items-center gap-[61px] text-2xl text-[#000] font-[Raleway] mq750:gap-[30px] mq1050:hidden">
                    <Typography
                        className="!m-0 relative z-[1] cursor-pointer whitespace-nowrap"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "600" }}
                        onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Главная
                    </Typography>
                    <Typography
                        className="!m-0 relative z-[1] cursor-pointer whitespace-nowrap"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "600" }}
                        onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Как это работает
                    </Typography>
                    <Typography
                        className="!m-0 relative z-[1] cursor-pointer whitespace-nowrap"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "600" }}
                        onClick={() => document.getElementById('tariffs')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Тарифы
                    </Typography>
                </Box>

                {/* Right: Login button */}
                <Box className="flex justify-end">
                    <Button
                        onClick={handleFindJobClick}
                        className="h-[60px] !pt-4 !pb-4 !pl-[51px] !pr-[51px] box-border z-[1]"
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
            </Box>
        </header>
    );
};

export default Header;
