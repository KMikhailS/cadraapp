import type {FunctionComponent} from "react";
import { Box, Typography, Button } from "@mui/material";
import {useNavigate} from "react-router";
import {AuthService} from "../../services/auth.service.ts";

export type ActionZoneType = {
    className?: string;
};

const ActionZone = ({ className = "" }: ActionZoneType) => {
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
            className={`self-stretch flex items-center justify-center !pt-0 !pb-[102px] !pl-0 !pr-0 box-border max-w-full text-left text-xl text-gray-02-10 font-[Raleway] ${className}`}
        >
            <Box className="w-[393px] rounded-tl-none rounded-tr-[100px] rounded-br-none rounded-bl-[100px] bg-[#004dff] flex flex-col items-start !pt-[39px] !pb-8 !pl-[47px] !pr-[47px] box-border gap-[29px] max-w-full">
                <Box className="w-[393px] h-[270px] relative rounded-tl-none rounded-tr-[100px] rounded-br-none rounded-bl-[100px] bg-[#004dff] hidden max-w-full" />
                <Box className="w-72 flex flex-col items-start gap-[21px]">
                    <Box className="flex items-start !pt-0 !pb-0 !pl-0.5 !pr-0.5">
                        <Typography
                            className="!m-0 relative z-[1]"
                            variant="inherit"
                            variantMapping={{ inherit: "h3" }}
                            sx={{ fontWeight: "700", color: "#fff" }}
                        >
                            Найти работу
                        </Typography>
                    </Box>
                    <div className="h-[76px] relative text-base flex items-center z-[1] text-white">
                        Cadra возьмёт рутину на себя: найдёт вакансии, отправит отклики и
                        подчеркнёт ваши сильные стороны.
                        <br />
                        Вы отдыхаете — Cadra работает.
                    </div>
                </Box>
                <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-2 !pr-0.5">
                    <Button
                        onClick={handleFindJobClick}
                        className="h-[50px] flex-1 !pt-4 !pb-[15px] box-border z-[1]"
                        disableElevation
                        variant="contained"
                        sx={{
                            textTransform: "none",
                            color: "#000",
                            fontSize: "16",
                            background: "#8ee800",
                            borderRadius: "9px",
                            "&:hover": { background: "#8ee800" },
                            height: 50,
                            whiteSpace: "nowrap",
                        }}
                    >
                        Найти работу
                    </Button>
                </Box>
            </Box>
        </section>
    );
};

export default ActionZone as FunctionComponent<ActionZoneType>;
