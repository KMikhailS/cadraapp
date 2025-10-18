import {type FunctionComponent} from "react";
import { Typography, Box } from "@mui/material";
import HamburgerMenu from "./HamburgerMenu";
import ResumeCardMobile from "./ResumeCardMobile";
import type { UserInfo } from "../../types/auth.types";
import {useApi} from "../../hooks/useApi.ts";
import {LoadingSpinner} from "../LoadingSpinner.tsx";
import {Button} from "../ui/button.tsx";

export type SearchType = {
    className?: string;
    userInfo?: UserInfo;
};

const SearchMobile: FunctionComponent<SearchType> = ({ className = ""}) => {
    // const { data: userInfo, loading, error } = useApi<UserInfo>('/me');

    // if (loading) {
    //     return (
    //         <div className="min-h-screen flex items-center justify-center bg-gray-50">
    //             <div className="text-center">
    //                 <LoadingSpinner size="lg" />
    //                 <p className="mt-4 text-gray-600">Загрузка профиля...</p>
    //             </div>
    //         </div>
    //     );
    // }
    // if (error) {
    //     return (
    //         <div className="min-h-screen flex items-center justify-center bg-gray-50">
    //             <div className="text-center">
    //                 <p className="text-red-600 mb-4">Ошибка загрузки профиля: {error}</p>
    //                 <Button onClick={() => window.location.reload()}>
    //                     Повторить попытку
    //                 </Button>
    //             </div>
    //         </div>
    //     );
    // }

    // Заглушка для userInfo
    const userInfo: UserInfo = {
        id: "12345",
        phone: "+79991234567",
        email: "test.user@example.com",
        firstName: "Иван",
        lastName: "Петров",
        middleName: "Сергеевич",
        selectedTariff: {
            isActive: true,
            title: "Профессионал",
            maxResponses: 100,
            spentResponses: 35,
            availableVacanciesForToday: 15
        },
        resumes: [
            {
                id: "resume-1",
                title: "Frontend Developer (React/TypeScript)",
                vacanciesToApply: 25
            },
            {
                id: "resume-2",
                title: "Full Stack JavaScript Developer",
                vacanciesToApply: 18
            },
            {
                id: "resume-3",
                title: "Senior React Developer",
                vacanciesToApply: 12
            }
        ]
    };

    return (
        <Box
            className={`w-full bg-[#fff] max-w-full overflow-hidden flex flex-col items-center !pt-[88px] !pb-[312px] box-border gap-6 leading-[normal] tracking-[normal] text-center text-xl text-[#53b7a9] font-['Nunito_Sans'] ${className}`}
        >
            <Box className="absolute top-[20px] left-[20px]">
                <HamburgerMenu />
            </Box>
            <section className="w-full max-w-[393px] flex flex-col items-center !pt-0 !pb-[84px] box-border gap-[27px] text-center text-[32px] text-[#000] font-[Raleway]">
                <Box className="flex flex-col items-center gap-[15px]">
                    <Typography
                        className="!m-0 relative"
                        variant="inherit"
                        variantMapping={{ inherit: "h1" }}
                        sx={{ fontWeight: "700", letterSpacing: "0.3px" }}
                    >
                        Резюме
                    </Typography>
                </Box>
                {userInfo?.resumes && userInfo.resumes.length > 0 ? (
                    userInfo.resumes.map((resume) => (
                        <ResumeCardMobile
                            key={resume.id}
                            resume={resume}
                            selectedTariff={userInfo.selectedTariff}
                        />
                    ))
                ) : (
                    <Box className="w-full max-w-[350px] rounded-[30px] bg-[#fff] border-[#004dff] border-solid border-[1px] box-border flex items-center justify-center !py-7 !px-[20px]">
                        <Typography
                            className="!m-0 relative text-center"
                            variant="inherit"
                            variantMapping={{ inherit: "p" }}
                            sx={{ fontWeight: "400", letterSpacing: "0.3px", fontSize: "15px" }}
                        >
                            У вас нет резюме на hh.ru
                        </Typography>
                    </Box>
                )}
            </section>
        </Box>
    );
};

export default SearchMobile;
