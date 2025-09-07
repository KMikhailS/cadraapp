import {
    BarChart3Icon,
    CreditCardIcon,
    FileTextIcon,
    HelpCircleIcon,
    LogOutIcon,
    SearchIcon,
    SettingsIcon,
    UserIcon,
} from "lucide-react";
import type { JSX } from "react";
import {Button} from "./ui/button.tsx";
import {Progress} from "./ui/progress.tsx";
// import {Separator} from "./ui/separator.tsx";
import {Avatar, AvatarFallback, AvatarImage} from "./ui/avatar.tsx";
import {Card, CardContent} from "./ui/card.tsx";

const sidebarMenuItems = [
    {icon: SearchIcon, label: "Создать поиск", isActive: true},
    {icon: BarChart3Icon, label: "Статистика", isActive: false},
    {icon: CreditCardIcon, label: "Подписка", isActive: false},
    {icon: FileTextIcon, label: "Резюмейкер", isActive: false},
    {icon: UserIcon, label: "Профиль", isActive: false},
    {icon: HelpCircleIcon, label: "FAQ", isActive: false},
];

const bottomMenuItems = [
    {icon: SettingsIcon, label: "Настройка"},
    {icon: LogOutIcon, label: "Выход"},
];

const timeFilters = [
    {label: "Сегодня", isActive: true},
    {label: "3 дня", isActive: false},
    {label: "7 дней", isActive: false},
    {label: "14 дней", isActive: false},
    {label: "30 дней", isActive: false},
];

const statisticsData = [
    {label: "Всего отправлено", value: 50, color: "#5e47d2", width: "w-full"},
    {label: "Не ответили", value: 40, color: "#979797", width: "w-[69%]"},
    {label: "Отказали", value: 7, color: "#ff4757", width: "w-[27%]"},
    {
        label: "Пригласили на собеседование",
        value: 3,
        color: "#009580",
        width: "w-[17%]",
    },
];

export const Statistic = (): JSX.Element => {
    return (
        <div
            className="bg-white grid justify-items-center [align-items:start] w-screen translate-y-[-1rem] animate-fade-in opacity-0"
            data-model-id="3:1646"
        >
            <div className="bg-white overflow-hidden w-[1728px] h-[1117px] flex">
                {/* Sidebar */}
                <aside
                    className="w-[251px] h-[1117px] bg-[#e1eff9] flex flex-col translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
                    {/* Logo */}
                    <div className="px-[59px] py-[17px]">
                        <h1 className="[font-family:'Nunito_Sans',Helvetica] font-extrabold text-[#7b5cdc] text-[32px] tracking-[0] leading-[normal]">
                            СADRA
                        </h1>
                    </div>

                    {/* Main Navigation */}
                    <nav className="flex-1">
                        {sidebarMenuItems.map((item) => (
                            <div
                                key={item.label}
                                className={`h-[52px] flex items-center px-[42px] cursor-pointer transition-colors hover:bg-white/10 ${
                                    item.isActive
                                        ? "bg-[url(https://c.animaapp.com/mf71lpnfSZNjv9/img/hide-bg---hide-bg-copy-mask-1.png)] bg-[100%_100%]"
                                        : ""
                                }`}
                            >
                                <item.icon className="w-[19px] h-[19px] mr-[20px] text-[#202224]"/>
                                <span
                                    className={`[font-family:'Nunito_Sans',Helvetica] text-sm tracking-[0.30px] leading-[normal] ${
                                        item.isActive
                                            ? "font-bold text-[#e1eff9]"
                                            : "font-semibold text-[#202224]"
                                    }`}
                                >
    {item.label}
    </span>
                            </div>
                        ))}
                    </nav>

                    {/*<Separator className="bg-gray-300"/>*/}

                    {/* Subscription Info */}
                    <div className="px-4 py-6">
                        <img
                            className="w-[251px] h-[125px] mb-4"
                            alt="Hide bg hide bg copy"
                            src="https://c.animaapp.com/mf71lpnfSZNjv9/img/hide-bg---hide-bg-copy-mask.png"
                        />
                        <div className="text-center mb-2">
    <span
        className="[font-family:'Nunito_Sans',Helvetica] font-bold text-[#53b7a9] text-sm tracking-[0.30px] leading-[normal]">
        Подписка стандарт
    </span>
                        </div>
                        <div className="text-center mb-4">
    <span
        className="[font-family:'Nunito_Sans',Helvetica] font-bold text-[#53b7a9] text-sm tracking-[0.30px] leading-[normal]">
        50 из 100
    </span>
                        </div>
                        <Progress value={50} className="mb-6 bg-[#d9d9d9]"/>
                        <Button
                            className="w-full bg-primaryhover hover:bg-primaryhover/90 text-gray-0210 font-body-text-inter-16-medium h-auto">
                            Пополнить
                        </Button>
                    </div>

                    {/*<Separator className="bg-gray-300"/>*/}

                    {/* Bottom Navigation */}
                    <div>
                        {bottomMenuItems.map((item) => (
                            <div
                                key={item.label}
                                className="h-[52px] flex items-center px-[42px] cursor-pointer transition-colors hover:bg-white/10"
                            >
                                <item.icon className="w-[22px] h-[22px] mr-[17px] text-[#202224]"/>
                                <span
                                    className="[font-family:'Nunito_Sans',Helvetica] font-semibold text-[#202224] text-sm tracking-[0.30px] leading-[normal]">
                {item.label}
                </span>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1 flex flex-col">
                    {/* Header */}
                    <header
                        className="h-[86px] bg-[#e1eff9] flex items-center justify-end px-8 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
                        <div className="flex items-center gap-4">
    <span
        className="[font-family:'Nunito_Sans',Helvetica] font-bold text-neutral-700 text-sm tracking-[0] leading-[normal]">
        Риттер Александр
    </span>
                            <Avatar className="w-[54px] h-[54px]">
                                <AvatarImage
                                    src="https://c.animaapp.com/mf71lpnfSZNjv9/img/man-438081-960-720.png"
                                    alt="Man"
                                />
                                <AvatarFallback>РА</AvatarFallback>
                            </Avatar>
                        </div>
                    </header>

                    {/* Statistics Content */}
                    <main
                        className="flex-1 p-8 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
                        <Card className="w-full h-full bg-[#fbfcfc] rounded-[30px] border-0">
                            <CardContent className="p-[65px]">
                                {/* Title and Time Filters */}
                                <div className="mb-16">
                                    <h1 className="[font-family:'Nunito_Sans',Helvetica] font-bold text-black text-[40px] tracking-[0.30px] leading-[normal] mb-8">
                                        Статистика
                                    </h1>
                                    <div className="flex gap-4 flex-wrap">
                                        {timeFilters.map((filter) => (
                                            <Button
                                                key={filter.label}
                                                variant={filter.isActive ? "default" : "secondary"}
                                                className={`h-auto px-4 py-2 rounded font-body-text-inter-14-medium transition-colors ${
                                                    filter.isActive
                                                        ? "bg-primarymain hover:bg-primarymain/90 text-gray-0210"
                                                        : "bg-[#d9d9d9] hover:bg-[#d9d9d9]/80 text-[#999999]"
                                                }`}
                                            >
                                                {filter.label}
                                            </Button>
                                        ))}
                                    </div>
                                </div>

                                {/* Statistics Bars */}
                                <div className="space-y-8">
                                    {statisticsData.map((stat) => (
                                        <div key={stat.label} className="flex items-center gap-8">
                                            <div className="w-[337px]">
            <span className="[font-family:'Inter',Helvetica] font-medium text-black text-xl tracking-[0] leading-5">
                {stat.label}
                </span>
                                            </div>
                                            <div className="flex-1 relative">
                                                <div
                                                    className={`h-8 rounded-[300px] flex items-center justify-center ${stat.width}`}
                                                    style={{backgroundColor: stat.color}}
                                                >
    <span className="[font-family:'Inter',Helvetica] font-extrabold text-white text-xl tracking-[0] leading-5">
        {stat.value}
        </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </main>
                </div>
            </div>
        </div>
    );
};
