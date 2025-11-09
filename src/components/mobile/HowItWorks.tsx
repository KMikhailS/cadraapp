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
            className={`self-stretch h-[350px] flex items-center justify-center !pt-0 !pb-[9px] !pl-[35px] !pr-[35px] box-border max-w-full text-left text-xl text-[#000] font-[Raleway] ${className}`}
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
                <Box className="w-[323px] shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 flex flex-col items-start !pt-[18px] !pb-0 !pl-[17px] !pr-[17px] box-border gap-[23.5px] max-w-full">
                    <Box className="w-[323px] h-[275px] relative shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 hidden max-w-full" />
                    <Typography
                        className="!m-0 relative z-[1]"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "700" }}
                    >
                        Войдите через hh.ru
                    </Typography>
                    <div className="h-[76px] relative text-base font-light flex items-center z-[1]">
                        Войдите через hh.ru и пользуйтесь без ограничений.
                        <br />
                        Мы официальный партнёр hh.ru — никаких рисков и блокировок.
                    </div>
                    <Box className="flex items-start !pt-0 !pb-0 !pl-[21px] !pr-5 text-gray-02-10">
                        <Box className="h-[111px] w-[248px] relative shadow-[0px_0px_2px_rgba(0,_0,_0,_0.25)] rounded-t-[15px] rounded-b-none bg-gray-02-10 z-[1]">
                            <Box className="absolute top-[0px] left-[0px] shadow-[0px_0px_2px_rgba(0,_0,_0,_0.25)] rounded-t-[15px] rounded-b-none bg-gray-02-10 w-full h-full hidden" />
                            <Button
                                onClick={handleFindJobClick}
                                className="absolute top-[42px] left-[35px] !pt-[9px] !pb-2.5 !pl-[60px] !pr-[53px] z-[2]"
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
        </section>
    );
};

export default HowItWorks as FunctionComponent<HowItWorksType>;
