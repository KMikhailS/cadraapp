import {
    BarChart3Icon,
    CreditCardIcon,
    HelpCircleIcon,
    LogOutIcon,
    SearchIcon,
    UserIcon,
} from "lucide-react";
import React, {type JSX, type ReactNode} from "react";
import { useNavigate, useLocation } from "react-router";
// import { LinearProgress } from "@mui/material";
import { Button } from "./ui/button.tsx";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar.tsx";
import {useApi} from "../hooks/useApi.ts";
import type {UserInfo} from "../types/auth.types.ts";
import {LoadingSpinner} from "./LoadingSpinner.tsx";
// import {AuthService} from "../services/auth.service.ts";

interface LayoutProps {
    children: ReactNode;
}

export const Layout = ({ children }: LayoutProps): JSX.Element => {
    const navigate = useNavigate();
    const location = useLocation();

    // Заглушка для userInfo
    const userInfo: UserInfo = {
        id: "12345",
        phone: "+79991234567",
        email: "test.user@example.com",
        firstName: "Иван",
        lastName: "Петров",
        middleName: "Сергеевич",
        showOnboarding: false,
        selectedTariff: {
            isActive: true,
            title: "Профессионал",
            maxResponses: 100,
            spentResponses: 35,
            availableVacanciesForToday: 200
        },
        resumes: [
            {
                id: "resume-1",
                title: "Frontend Developer (React/TypeScript)",
                settings: null,
                vacanciesToApply: 445
            },
            // {
            //     id: "resume-2",
            //     settings: null,
            //     title: "Full Stack JavaScript Developer с непреазойденным опытом разработки программ, а также опытом межличностного общения с руководством атомных станций",
            //     vacanciesToApply: 18
            // },
            // {
            //     id: "resume-3",
            //     settings: null,
            //     title: "Senior React Developer",
            //     vacanciesToApply: 12
            // }
        ]
    };

    // const { data: userInfo, loading, error } = useApi<UserInfo>('/me');
    //
    // if (loading) {
    //     return (
    //         <div className="min-h-screen flex items-center justify-center bg-[#FAFBFF]">
    //             <div className="text-center">
    //                 <LoadingSpinner size="lg" />
    //                 <p className="mt-4 text-gray-600">Загрузка профиля...</p>
    //             </div>
    //         </div>
    //     );
    // }
    // if (error) {
    //     return (
    //         <div className="min-h-screen flex items-center justify-center bg-[#FAFBFF]">
    //             <div className="text-center">
    //                 <p className="text-red-600 mb-4">Ошибка загрузки профиля: {error}</p>
    //                 <Button onClick={() => window.location.reload()}>
    //                     Повторить попытку
    //                 </Button>
    //             </div>
    //         </div>
    //     );
    // }

    const navigationItems = [
        { icon: SearchIcon, label: "Мои резюме", path: "/search" },
        { icon: BarChart3Icon, label: "Статистика", path: "/statistics" },
        { icon: UserIcon, label: "Профиль", path: "/profile" },
        { icon: HelpCircleIcon, label: "Поддержка", path: "/faq" },
        { icon: CreditCardIcon, label: "Подписка", path: "/subscription" },
    ];

    const bottomNavigationItems = [
        { icon: LogOutIcon, label: "Выход", path: "/" },
    ];

    const handleNavigation = (item: typeof navigationItems[0]) => {
        navigate(item.path);
    };

    return (
        <div className="bg-[#FAFBFF] min-h-screen w-full">
            <div className="flex w-full">
                {/* Left Sidebar */}
                <aside className="w-[306px] min-h-screen bg-white flex flex-col fixed left-0 top-0 h-screen overflow-y-auto shadow-sm">
                    {/* Logo */}
                    <div className="px-10 pt-9 pb-0 mb-16">
                        <span className="font-[Raleway] text-[26px] font-semibold text-[#004dff]">
                            CADRA
                        </span>
                    </div>

                    {/* Navigation Items */}
                    <nav className="flex-1 px-7">
                        {navigationItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <div
                                    key={item.label}
                                    className={`flex items-center gap-3.5 px-3 py-3 mb-4 rounded-lg cursor-pointer ${
                                        isActive
                                            ? "bg-[#5932EA] text-white"
                                            : "text-[#4A4A4A] hover:bg-[#F5F5FF]"
                                    }`}
                                    onClick={() => handleNavigation(item)}
                                >
                                    <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                                        <item.icon className="w-6 h-6" strokeWidth={2} />
                                    </div>
                                    <span className={`text-sm flex-1 ${isActive ? "font-semibold" : "font-medium"}`} style={{ fontFamily: 'Raleway', fontWeight: 500, fontSize: 'calc(0.875rem + 4px)' }}>
                                        {item.label}
                                    </span>
                                </div>
                            );
                        })}
                    </nav>

                    {/* Subscription Status Card */}
                    <div className="px-7 mb-6">
                        <div className="bg-gradient-to-br from-[#B372BD] to-[#5932EA] rounded-[20px] p-6 text-center">
                            <div className="text-white text-sm font-semibold mb-4 leading-relaxed">
                                {userInfo?.selectedTariff?.title ? (
                                    <>
                                        <div className="mb-2">{userInfo.selectedTariff.title}</div>
                                        <div className="text-xs font-normal opacity-90">
                                            {userInfo.selectedTariff.spentResponses} из {userInfo.selectedTariff.maxResponses} откликов
                                        </div>
                                    </>
                                ) : (
                                    <>Нет активной подписки</>
                                )}
                            </div>
                            <button
                                className="bg-white text-[#5932EA] px-6 py-2.5 rounded-full text-sm font-semibold hover:shadow-lg"
                                onClick={() => navigate('/subscription')}
                            >
                                Пополнить
                            </button>
                        </div>
                    </div>

                    {/* User Profile */}
                    <div className="px-7 pb-9 border-t border-[#F0F0F0]">
                        <div className="flex items-center gap-3 pt-6 cursor-pointer hover:bg-[#FAFBFF] p-3 rounded-lg">
                            <Avatar className="w-[42px] h-[42px]">
                                <AvatarImage
                                    src="/images/user-icon.png"
                                    alt="User avatar"
                                />
                                <AvatarFallback className="bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white">
                                    {userInfo ? `${userInfo.firstName[0]}${userInfo.lastName[0]}` : 'РА'}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <div className="text-sm font-semibold text-black [font-family:'Nunito_Sans',Helvetica]">
                                    {userInfo ? `${userInfo.firstName} ${userInfo.lastName}` : 'Loading...'}
                                </div>
                                <div className="text-xs text-[#757575] [font-family:'Nunito_Sans',Helvetica]">
                                    Пользователь
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Navigation - Logout */}
                    <div className="px-7 pb-6">
                        {bottomNavigationItems.map((item) => (
                            <div
                                key={item.label}
                                className="flex items-center gap-3.5 px-3 py-3 rounded-lg cursor-pointer text-[#4A4A4A] hover:bg-[#F5F5FF]"
                                onClick={() => handleNavigation(item)}
                            >
                                <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                                    <item.icon className="w-6 h-6" strokeWidth={2} />
                                </div>
                                <span className="text-sm font-medium flex-1" style={{ fontFamily: 'Raleway', fontWeight: 500, fontSize: 'calc(0.875rem + 4px)' }}>
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 ml-[306px]">
                    {/* Content Area */}
                    <div className="px-24">
                        {React.cloneElement(children as React.ReactElement<any>, { userInfo })}
                    </div>
                </main>
            </div>
        </div>
    );
};