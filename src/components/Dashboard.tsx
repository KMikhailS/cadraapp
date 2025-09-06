import {
    BarChart3Icon,
    CreditCardIcon,
    // FileTextIcon,
    HelpCircleIcon,
    LogOutIcon,
    SearchIcon,
    // SettingsIcon,
    UserIcon,
} from "lucide-react";
import {type JSX} from "react";
import {Progress} from "./ui/progress.tsx";
import { Button } from "./ui/button.tsx";
import {Avatar,
    AvatarFallback,
    AvatarImage
} from "./ui/avatar.tsx";
import {ResumeCard} from "./ResumeCard.tsx";
import {useApi} from "../hooks/useApi.ts";
import type {UserInfo} from "../types/auth.types.ts";
import {LoadingSpinner} from "./LoadingSpinner.tsx";

const navigationItems = [
    { icon: SearchIcon, label: "Создать поиск", active: true },
    { icon: BarChart3Icon, label: "Статистика", active: false },
    // { icon: FileTextIcon, label: "Резюмейкер", active: false },
    { icon: UserIcon, label: "Профиль", active: false },
    { icon: HelpCircleIcon, label: "FAQ", active: false },
    { icon: CreditCardIcon, label: "Подписка", active: false },
];

const bottomNavigationItems = [
    // { icon: SettingsIcon, label: "Настройка" },
    { icon: LogOutIcon, label: "Выход" },
];

export const Dashboard = (): JSX.Element => {
    const { data: userInfo, loading, error } = useApi<UserInfo>('/me');

    // Show loading spinner while fetching user data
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

    // Show error message if API call failed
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

    return (
        <div
            className="bg-white min-h-screen w-full"
            data-model-id="465:584"
        >
            <div className="flex w-full">
                {/* Left Sidebar */}
                <aside className="w-[251px] min-h-screen bg-[#e1eff9] flex flex-col">
                    {/* Logo */}
                    <div className="px-[60px] py-[17px]">
                        <h1 className="[font-family:'Nunito_Sans',Helvetica] font-extrabold text-[#7b5cdc] text-[32px] tracking-[0] leading-[normal]">
                            СADRA
                        </h1>
                    </div>

                    {/* Navigation Items */}
                    <nav className="flex-1">
                        {navigationItems.map((item) => (
                            <div
                                key={item.label}
                                className={`w-full h-[52px] flex items-center px-[42px] cursor-pointer hover:bg-black/5 ${
                                    item.active
                                        ? "bg-[url(https://c.animaapp.com/mf5ijdp3WEfwsy/img/hide-bg---hide-bg-copy-mask-1.png)] bg-[100%_100%]"
                                        : ""
                                }`}
                            >
                                <item.icon className="w-[19px] h-[19px] mr-[20px]" />
                                <span
                                    className={`[font-family:'Nunito_Sans',Helvetica] text-sm tracking-[0.30px] leading-[normal] ${
                                        item.active
                                            ? "font-bold text-[#e1eff9]"
                                            : "font-semibold text-[#202224]"
                                    }`}
                                >
                  {item.label}
                </span>
                            </div>
                        ))}
                    </nav>

                    {/* Subscription Status */}
                    <div className="px-4 py-4">
                        <img
                            className="w-full h-[125px] mb-4"
                            alt="Hide bg hide bg copy"
                            src="https://c.animaapp.com/mf5ijdp3WEfwsy/img/hide-bg---hide-bg-copy-mask.png"
                        />

                        <div className="text-center mb-2">
                            <div className="[font-family:'Nunito_Sans',Helvetica] font-bold text-[#53b7a9] text-sm tracking-[0.30px] leading-[normal]">
                                {/*{userInfo?.selectedTariff?.title || 'Подписка стандарт'}*/}
                                Подписка стандарт
                            </div>
                        </div>

                        <div className="px-2 mb-4">
                            <Progress value={50} className="h-2 bg-[#d9d9d9]" />
                            <div className="text-center mt-2">
                <span className="[font-family:'Nunito_Sans',Helvetica] font-bold text-[#53b7a9] text-sm tracking-[0.30px] leading-[normal]">
                  50 из 100
                </span>
                            </div>
                        </div>

                        <Button className="w-full bg-primaryhover hover:bg-primaryhover/90 text-gray-0210 h-auto py-2">
              <span className="font-body-text-inter-16-medium font-[number:var(--body-text-inter-16-medium-font-weight)] text-[length:var(--body-text-inter-16-medium-font-size)] tracking-[var(--body-text-inter-16-medium-letter-spacing)] leading-[var(--body-text-inter-16-medium-line-height)] [font-style:var(--body-text-inter-16-medium-font-style)]">
                Пополнить
              </span>
                        </Button>
                    </div>

                    {/* Divider */}
                    <img
                        className="w-full h-px"
                        alt="Divider"
                        src="https://c.animaapp.com/mf5ijdp3WEfwsy/img/divider.svg"
                    />

                    {/* Bottom Navigation */}
                    <div>
                        {bottomNavigationItems.map((item) => (
                            <div
                                key={item.label}
                                className="w-full h-[52px] flex items-center px-[42px] cursor-pointer hover:bg-black/5"
                            >
                                <item.icon className="w-[22px] h-[22px] mr-[25px]" />
                                <span className="[font-family:'Nunito_Sans',Helvetica] font-semibold text-[#202224] text-sm tracking-[0.30px] leading-[normal]">
                  {item.label}
                </span>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1">
                    {/* Top Header */}
                    <header className="h-[86px] bg-[#e1eff9] flex items-center justify-end px-6">
                        <div className="flex items-center gap-4">
                            <Avatar className="w-[54px] h-[54px]">
                                <AvatarImage
                                    src="https://c.animaapp.com/mf5ijdp3WEfwsy/img/man-438081-960-720.png"
                                    alt="User avatar"
                                />
                                <AvatarFallback>
                                    {userInfo ? `${userInfo.firstName[0]}${userInfo.lastName[0]}` : 'РА'}
                                </AvatarFallback>
                            </Avatar>
                            <span className="[font-family:'Nunito_Sans',Helvetica] font-bold text-neutral-700 text-sm tracking-[0] leading-[normal]">
                                {userInfo ? `${userInfo.firstName} ${userInfo.lastName}` : 'Loading...'}
                            </span>
                        </div>
                    </header>

                    {/* Content Area */}
                    <div className="p-6">
                        {/* Main Title and Apply All Button */}
                        <div className="flex items-start justify-between mb-8">
                            {/*<h1 className="max-w-[940px] [font-family:'Roboto',Helvetica] font-bold text-black text-4xl tracking-[-0.25px] leading-[64px]">*/}
                            {/*    По вашему резюме найдено 520 подходящих вакансий*/}
                            {/*</h1>*/}

                {/*            <Button className="bg-colorsgreen hover:bg-colorsgreen/90 text-gray-0210 rounded-[10px] h-[68px] px-4 py-2 min-w-[287px]">*/}
                {/*<span className="[font-family:'Inter',Helvetica] font-medium text-2xl text-center tracking-[0] leading-6 whitespace-nowrap">*/}
                {/*  Откликнуться на все*/}
                {/*</span>*/}
                {/*            </Button>*/}
                        </div>

                        {/* Resume Cards Section */}
                        <div className="w-full mb-6 space-y-4">
                            {userInfo?.resumes?.map((resume) => (
                                <ResumeCard key={resume.id} resume={resume} />
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};
