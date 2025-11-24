import type {FunctionComponent} from "react";
import { Typography, Box, Button } from "@mui/material";
import { useNavigate } from "react-router";
import HamburgerMenu from "./HamburgerMenu";
import type { UserInfo } from "../../types/auth.types";
import {useApi} from "../../hooks/useApi.ts";
import {LoadingSpinner} from "../LoadingSpinner.tsx";

export type LkType = {
    className?: string;
    userInfo?: UserInfo;
};

const ProfileMobile: FunctionComponent<LkType> = ({className = ""}) => {
    const navigate = useNavigate();
    const { data: userInfo, loading, error } = useApi<UserInfo>('/me');

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <LoadingSpinner size="lg" />
                    <p className="mt-4 text-gray-600">Загрузка профиля...</p>
                </div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <p className="text-red-600 mb-4">Ошибка загрузки профиля: {error}</p>
                    <Button onClick={() => window.location.reload()}>
                        Повторить попытку
                    </Button>
                </div>
            </div>
        );
    }
    // Заглушка для userInfo
    // const userInfo: UserInfo = {
    //     id: "12345",
    //     phone: "+79991234567",
    //     email: "test.user@example.com",
    //     firstName: "Иван",
    //     lastName: "Петров",
    //     middleName: "Сергеевич",
    //     showOnboarding: false,
    //     isAnyTariffSelected: false,
    //     message: null,
    //     selectedTariff: {
    //         isActive: true,
    //         title: "Профессионал",
    //         maxResponses: 100,
    //         spentResponses: 35,
    //         availableVacanciesForToday: 200
    //     },
    //     resumes: [
    //         {
    //             id: "resume-1",
    //             title: "Frontend Developer (React/TypeScript)",
    //             settings: null,
    //             vacanciesToApply: 445
    //         },
    //         {
    //             id: "resume-2",
    //             settings: null,
    //             title: "Full Stack JavaScript Developer с непреазойденным опытом разработки программ",
    //             vacanciesToApply: 18
    //         },
    //         // {
    //         //     id: "resume-3",
    //         //     settings: null,
    //         //     title: "Senior React Developer",
    //         //     vacanciesToApply: 12
    //         // }
    //     ]
    // };

    return (
        <Box
            className={`bg-[#fff] max-w-full overflow-hidden flex flex-col items-start !pt-[88px] !pb-[100px] !pl-[33px] !pr-[33px] box-border gap-[23px] leading-[normal] tracking-[normal] text-left text-base text-[#000] font-[Raleway] ${className}`}
        >
            <Box className="absolute top-[20px] left-[20px]">
                <HamburgerMenu/>
            </Box>
            <Box className="flex items-start !pt-0 !pb-[19px] !pl-[90px] !pr-[89px] text-[32px]">
                <Typography
                    className="!m-0 relative"
                    variant="inherit"
                    variantMapping={{inherit: "h1"}}
                    sx={{fontWeight: "700", letterSpacing: "0.3px"}}
                >
                    Профиль
                </Typography>
            </Box>
            <Typography
                className="!m-0 relative"
                variant="inherit"
                variantMapping={{inherit: "h3"}}
                sx={{fontWeight: "700", fontSize: "24px", letterSpacing: "0.3px"}}
            >
                {userInfo?.firstName} {userInfo?.lastName}
            </Typography>
            <Box className="w-full flex flex-col items-start text-[#979797] font-['Nunito_Sans']">
                <Box className="flex flex-col items-start w-full">
                    <Typography
                        className="relative"
                        variant="inherit"
                        variantMapping={{inherit: "b"}}
                        sx={{letterSpacing: "0.3px", fontWeight: "700"}}
                    >
                        Текущий тариф
                    </Typography>
                    <Typography
                        className="!m-0 relative text-[#000] !mt-2"
                        variant="inherit"
                        variantMapping={{inherit: "h3"}}
                        sx={{fontWeight: "700", fontSize: "24px", letterSpacing: "0.3px"}}
                    >
                        {userInfo?.selectedTariff?.title || "Подписка отсутствует"}
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    onClick={() => navigate('/subscription')}
                    sx={{
                        marginTop: "16px",
                        backgroundColor: "#8ee800",
                        color: "#000",
                        borderRadius: "30px",
                        padding: "10px 24px",
                        textTransform: "none",
                        fontFamily: "Inter, Helvetica",
                        fontWeight: 500,
                        fontSize: "16px",
                        "&:hover": {
                            backgroundColor: "#8ee800"
                        }
                    }}
                >
                    Изменить тариф
                </Button>
            </Box>
            {/*<Box className="flex items-start !pt-0 !pb-0 !pl-px !pr-px text-[#979797] font-['Nunito_Sans']">*/}
            {/*    <Box className="flex flex-col items-start">*/}
            {/*        <Typography*/}
            {/*            className="relative"*/}
            {/*            variant="inherit"*/}
            {/*            variantMapping={{inherit: "b"}}*/}
            {/*            sx={{letterSpacing: "0.3px", fontWeight: "700"}}*/}
            {/*        >*/}
            {/*            ID пользователя*/}
            {/*        </Typography>*/}
            {/*        <Typography*/}
            {/*            className="!m-0 relative text-[#000] !mt-2"*/}
            {/*            variant="inherit"*/}
            {/*            variantMapping={{inherit: "h3"}}*/}
            {/*            sx={{fontWeight: "700", fontSize: "24px", letterSpacing: "0.3px"}}*/}
            {/*        >*/}
            {/*            #{userInfo?.id || "Профиль не найден"}*/}
            {/*        </Typography>*/}
            {/*    </Box>*/}
            {/*</Box>*/}
            {/*<Box className="flex items-start !pt-0 !pb-0 !pl-px !pr-px text-[#979797] font-['Nunito_Sans']">*/}
            {/*    <Box className="flex flex-col items-start">*/}
            {/*        <Typography*/}
            {/*            className="relative"*/}
            {/*            variant="inherit"*/}
            {/*            variantMapping={{inherit: "b"}}*/}
            {/*            sx={{letterSpacing: "0.3px", fontWeight: "700"}}*/}
            {/*        >*/}
            {/*            E-mail*/}
            {/*        </Typography>*/}
            {/*        <Typography*/}
            {/*            className="!m-0 relative text-[#000] !mt-2"*/}
            {/*            variant="inherit"*/}
            {/*            variantMapping={{inherit: "h3"}}*/}
            {/*            sx={{fontWeight: "700", fontSize: "24px", letterSpacing: "0.3px"}}*/}
            {/*        >*/}
            {/*            {userInfo?.email || "Email не добавлен"}*/}
            {/*        </Typography>*/}
            {/*    </Box>*/}
            {/*</Box>*/}
            {/*<Box className="flex items-start !pt-0 !pb-0 !pl-px !pr-px text-[#979797] font-['Nunito_Sans']">*/}
            {/*    <Box className="flex flex-col items-start">*/}
            {/*        <Typography*/}
            {/*            className="relative"*/}
            {/*            variant="inherit"*/}
            {/*            variantMapping={{inherit: "b"}}*/}
            {/*            sx={{letterSpacing: "0.3px", fontWeight: "700"}}*/}
            {/*        >*/}
            {/*            Номер телефона*/}
            {/*        </Typography>*/}
            {/*        <Typography*/}
            {/*            className="!m-0 relative text-[#000] !mt-2"*/}
            {/*            variant="inherit"*/}
            {/*            variantMapping={{inherit: "h3"}}*/}
            {/*            sx={{fontWeight: "700", fontSize: "24px", letterSpacing: "0.3px"}}*/}
            {/*        >*/}
            {/*            {userInfo?.phone || "Номер телефона не добавлен"}*/}
            {/*        </Typography>*/}
            {/*    </Box>*/}
            {/*</Box>*/}
            <Box className="flex items-start !pt-0 !pb-0 !pl-px !pr-px text-[#979797] font-['Nunito_Sans']">
                <Box className="flex flex-col items-start">
                    <Typography
                        className="relative"
                        variant="inherit"
                        variantMapping={{inherit: "b"}}
                        sx={{letterSpacing: "0.3px", fontWeight: "700"}}
                    >
                        Доступно откликов на сегодня
                    </Typography>
                    <Typography
                        className="!m-0 relative text-[#000] !mt-2"
                        variant="inherit"
                        variantMapping={{inherit: "h3"}}
                        sx={{fontWeight: "700", fontSize: "24px", letterSpacing: "0.3px"}}
                    >
                        {!userInfo?.selectedTariff?.availableVacanciesForToday || userInfo?.selectedTariff?.availableVacanciesForToday === 0
                            ? "Отклики не доступны."
                            : userInfo?.selectedTariff?.availableVacanciesForToday}
                    </Typography>
                </Box>
            </Box>
            <Box className="flex items-start !pt-0 !pb-0 !pl-px !pr-px text-[#979797] font-['Nunito_Sans']">
                <Box className="flex flex-col items-start">
                    <Typography
                        className="relative"
                        variant="inherit"
                        variantMapping={{inherit: "b"}}
                        sx={{letterSpacing: "0.3px", fontWeight: "700"}}
                    >
                        Доступно откликов всего
                    </Typography>
                    <Typography
                        className="!m-0 relative text-[#000] !mt-2"
                        variant="inherit"
                        variantMapping={{inherit: "h3"}}
                        sx={{fontWeight: "700", fontSize: "24px", letterSpacing: "0.3px"}}
                    >
                        {!userInfo?.selectedTariff?.maxResponses || userInfo?.selectedTariff?.maxResponses === 0
                            ? "Отклики не доступны"
                            : (userInfo.selectedTariff.maxResponses - (userInfo.selectedTariff.spentResponses || 0))}
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};

export default ProfileMobile;
