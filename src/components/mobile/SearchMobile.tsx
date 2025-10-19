import {type FunctionComponent, useState} from "react";
import { Typography, Box } from "@mui/material";
import { useNavigate } from "react-router";
import HamburgerMenu from "./HamburgerMenu";
import ResumeCardMobile from "./ResumeCardMobile";
import ResumeResponseMobile from "./ResumeResponseMobile";
import ResumeSettingsMobile from "./ResumeSettingsMobile";
import type { UserInfo, Resume } from "../../types/auth.types";
import {useApi} from "../../hooks/useApi.ts";
import {LoadingSpinner} from "../LoadingSpinner.tsx";
import {Button} from "../ui/button.tsx";

export type SearchType = {
    className?: string;
    userInfo?: UserInfo;
};

const SearchMobile: FunctionComponent<SearchType> = ({ className = ""}) => {
    const navigate = useNavigate();
    const [selectedResume, setSelectedResume] = useState<Resume | null>(null);
    const [viewMode, setViewMode] = useState<'list' | 'responses' | 'settings'>('list');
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
    //             vacanciesToApply: 445
    //         },
    //         {
    //             id: "resume-2",
    //             title: "Full Stack JavaScript Developer с непреазойденным опытом разработки программ",
    //             vacanciesToApply: 18
    //         },
    //         {
    //             id: "resume-3",
    //             title: "Senior React Developer",
    //             vacanciesToApply: 12
    //         }
    //     ]
    // };

    // Если выбрано резюме, показываем соответствующий компонент
    if (selectedResume && viewMode === 'responses') {
        return (
            <ResumeResponseMobile
                resume={selectedResume}
                selectedTariff={userInfo?.selectedTariff ?? null}
                onBack={() => {
                    setSelectedResume(null);
                    setViewMode('list');
                }}
            />
        );
    }

    if (selectedResume && viewMode === 'settings') {
        return (
            <ResumeSettingsMobile
                resume={selectedResume}
                onBack={() => {
                    setSelectedResume(null);
                    setViewMode('list');
                }}
            />
        );
    }

    return (
        <Box
            className={`w-full bg-[#fafafa] min-h-screen flex flex-col ${className}`}
        >
            <Box className="fixed top-5 left-5 z-50">
                <HamburgerMenu />
            </Box>

            <Box className="flex-1 flex flex-col items-center pt-20 pb-6">
                <Box className="w-full px-4 mb-3">
                    <Box className="bg-white rounded-[20px] p-4 flex items-center justify-between">
                        <Typography
                            className="text-black"
                            variant="inherit"
                            variantMapping={{ inherit: "h1" }}
                            sx={{ fontFamily: "Raleway", fontWeight: "700", fontSize: "26px", margin: 0 }}
                        >
                            Мои Резюме
                        </Typography>
                        <svg
                            width="32"
                            height="32"
                            viewBox="0 0 32 32"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <rect x="6" y="4" width="20" height="24" rx="2" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                            <line x1="10" y1="10" x2="22" y2="10" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
                            <line x1="10" y1="15" x2="22" y2="15" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
                            <line x1="10" y1="20" x2="18" y2="20" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                    </Box>
                </Box>

                <Box className="w-full px-4 flex flex-col gap-3">
                    {userInfo?.resumes && userInfo.resumes.length > 0 ? (
                        userInfo.resumes.map((resume) => (
                            <ResumeCardMobile
                                key={resume.id}
                                resume={resume}
                                // selectedTariff={userInfo?.selectedTariff ?? null}
                                onResponses={() => {
                                    setSelectedResume(resume);
                                    setViewMode('responses');
                                }}
                                onConfigure={() => {
                                    setSelectedResume(resume);
                                    setViewMode('settings');
                                }}
                            />
                        ))
                    ) : (
                        <Box className="w-3/4 mx-auto mt-auto mb-6">
                            <Typography
                                className="!m-0 text-center text-base text-gray-700"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                            >
                                У вас нет резюме на hh.ru
                            </Typography>
                        </Box>
                    )}
                </Box>

                <Box className="w-3/4 mx-auto mt-auto mb-6">
                    <Box
                        className="bg-[#fcc979] rounded-[20px] p-4 flex items-center justify-center cursor-pointer"
                        onClick={() => navigate('/subscription')}
                    >
                        <Typography
                            className="text-black"
                            variant="inherit"
                            variantMapping={{ inherit: "h2" }}
                            sx={{ fontFamily: "Raleway", fontWeight: "700", fontSize: "20px", margin: 0 }}
                        >
                            {userInfo?.selectedTariff && userInfo.selectedTariff.isActive
                                ? "Изменить тариф"
                                : "Оформить тариф"}
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default SearchMobile;
