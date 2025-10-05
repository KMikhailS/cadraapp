import type {FunctionComponent} from "react";
import { Typography, Box, Button } from "@mui/material";
import HamburgerMenu from "./HamburgerMenu";
import type { UserInfo } from "../../types/auth.types";

export type LkType = {
    className?: string;
    userInfo?: UserInfo;
};

const ProfileMobile: FunctionComponent<LkType> = ({ className = "", userInfo }) => {
    return (
        <Box
            className={`bg-[#fff] max-w-full overflow-hidden flex flex-col items-start !pt-[131px] !pb-[100px] !pl-[33px] !pr-[33px] box-border gap-[23px] leading-[normal] tracking-[normal] text-left text-base text-[#000] font-[Raleway] ${className}`}
        >
            <Box className="absolute top-[20px] left-[20px]">
                <HamburgerMenu />
            </Box>
            <Box className="flex items-start !pt-0 !pb-[19px] !pl-[90px] !pr-[89px] text-[32px]">
                <Typography
                    className="!m-0 relative"
                    variant="inherit"
                    variantMapping={{ inherit: "h1" }}
                    sx={{ fontWeight: "700", letterSpacing: "0.3px" }}
                >
                    Профиль
                </Typography>
            </Box>
            <Typography
                className="!m-0 relative"
                variant="inherit"
                variantMapping={{ inherit: "h3" }}
                sx={{ fontWeight: "700", fontSize: "24px", letterSpacing: "0.3px" }}
            >
                {userInfo?.firstName} {userInfo?.lastName}
            </Typography>
            <Box className="flex items-start !pt-0 !pb-0 !pl-px !pr-px text-[#979797] font-['Nunito_Sans']">
                <Box className="flex flex-col items-start">
                    <Typography
                        className="relative"
                        variant="inherit"
                        variantMapping={{ inherit: "b" }}
                        sx={{ letterSpacing: "0.3px", fontWeight: "700" }}
                    >
                        ID пользователя
                    </Typography>
                    <Typography
                        className="!m-0 relative text-[#000] !mt-[-12px]"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "700", fontSize: "24px", letterSpacing: "0.3px" }}
                    >
                        #{userInfo?.id || "141666067"}
                    </Typography>
                </Box>
            </Box>
            <Box className="flex items-start !pt-0 !pb-0 !pl-px !pr-px text-[#979797] font-['Nunito_Sans']">
                <Box className="flex flex-col items-start">
                    <Typography
                        className="relative"
                        variant="inherit"
                        variantMapping={{ inherit: "b" }}
                        sx={{ letterSpacing: "0.3px", fontWeight: "700" }}
                    >
                        E-mail
                    </Typography>
                    <Typography
                        className="!m-0 relative text-[#000] !mt-[-12px]"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "700", fontSize: "24px", letterSpacing: "0.3px" }}
                    >
                        {userInfo?.email || "oneritter@gmail.com"}
                    </Typography>
                </Box>
            </Box>
            <Box className="flex items-start !pt-0 !pb-0 !pl-px !pr-px text-[#979797] font-['Nunito_Sans']">
                <Box className="flex flex-col items-start">
                    <Typography
                        className="relative"
                        variant="inherit"
                        variantMapping={{ inherit: "b" }}
                        sx={{ letterSpacing: "0.3px", fontWeight: "700" }}
                    >
                        Номер телефона
                    </Typography>
                    <Typography
                        className="!m-0 relative text-[#000] !mt-[-12px]"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "700", fontSize: "24px", letterSpacing: "0.3px" }}
                    >
                        {userInfo?.phone || "Не добавлен"}
                    </Typography>
                </Box>
            </Box>
            <Box className="w-full flex flex-col items-start text-[#979797] font-['Nunito_Sans']">
                <Box className="flex flex-col items-start w-full">
                    <Typography
                        className="relative"
                        variant="inherit"
                        variantMapping={{ inherit: "b" }}
                        sx={{ letterSpacing: "0.3px", fontWeight: "700" }}
                    >
                        Текущий тариф
                    </Typography>
                    <Typography
                        className="!m-0 relative text-[#000] !mt-[-12px]"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "700", fontSize: "24px", letterSpacing: "0.3px" }}
                    >
                        {userInfo?.selectedTariff?.title || "Подписка отсутствует"}
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    sx={{
                        marginTop: "16px",
                        backgroundColor: "#5e47d2",
                        borderRadius: "30px",
                        padding: "10px 24px",
                        textTransform: "none",
                        fontFamily: "Inter, Helvetica",
                        fontWeight: 500,
                        fontSize: "16px",
                        "&:hover": {
                            backgroundColor: "#4d38b8"
                        }
                    }}
                >
                    Изменить подписку
                </Button>
            </Box>
        </Box>
    );
};

export default ProfileMobile;
