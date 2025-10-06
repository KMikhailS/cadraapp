import type {FunctionComponent} from "react";
import { Typography, Button, Box } from "@mui/material";
import {useNavigate} from "react-router";
import {AuthService} from "../../services/auth.service.ts";

export type FrameComponent3Type = {
    className?: string;
};

const HeroMobile: FunctionComponent<FrameComponent3Type> = ({className = "",}) => {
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
            className={`self-stretch flex flex-col items-center gap-10 max-w-full text-left text-[32px] text-[#004dff] font-['Ralphi_Sans_Test'] ${className}`}
        >
            <Box className="self-stretch flex items-center justify-center !pt-0 !pb-0 !pl-6 !pr-6 box-border max-w-full">
                <Box className="w-full max-w-[382px] flex flex-col items-start gap-[19px]">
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
                    <Box className="flex flex-col items-start gap-[22px] max-w-full text-[#000] font-[Raleway]">
                        <Typography
                            className="!m-0 relative"
                            variant="inherit"
                            variantMapping={{ inherit: "h1" }}
                            sx={{ fontWeight: "700" }}
                        >
                            <Typography className="!m-0" variant="inherit">
                                Работа мечты
                            </Typography>
                            <Typography
                                className="!m-0"
                                variant="inherit"
                            >{`быстрее, чем вы `}</Typography>
                            <Typography className="!m-0" variant="inherit">
                                думаете
                            </Typography>
                        </Typography>
                        <div className="w-[334px] h-[63px] relative text-lg font-medium flex items-center max-w-full">
                            Cadra откликается на сотни вакансий HH. Больше приглашений —
                            меньше рутины.
                        </div>
                    </Box>
                </Box>
            </Box>
            <Box className="self-stretch h-[304px] relative flex items-center justify-center">
                <Box className="absolute top-[15px] left-1/2 -translate-x-1/2 rounded-tl-none rounded-tr-[200px] rounded-br-none rounded-bl-[200px] bg-[#26a4fe] w-[393px] h-[289px]" />
                <img
                    className="absolute h-full top-[0px] bottom-[0px] left-1/2 -translate-x-1/2 max-h-full w-[268px] object-cover z-[1]"
                    loading="lazy"
                    alt=""
                    src="/images/girl-2.png"
                />
            </Box>
        </section>
    );
};

export default HeroMobile;
