import { type JSX, useState } from "react";
import type { Resume, UserInfo } from "../types/auth.types.ts";
import { Button } from "./ui/button.tsx";
import { Card, CardContent } from "./ui/card.tsx";

interface ResumeDashboardProps {
    resume: Resume;
    userInfo: UserInfo;
    onBack: () => void;
}

export const ResumeDashboard = ({
    resume,
    userInfo,
    onBack
}: ResumeDashboardProps): JSX.Element => {
    const [showSettings, setShowSettings] = useState(false);

    const toggleSettings = () => {
        setShowSettings(!showSettings);
    };

    return (
        <div className="p-8">
            <div
                className="flex items-center gap-2 cursor-pointer mb-6"
                onClick={onBack}
            >
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M12.5 15L7.5 10L12.5 5"
                        stroke="#4169E1"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
                <span
                    className="text-[#4169E1] text-base font-semibold"
                    style={{ fontFamily: 'Raleway' }}
                >
                    Назад
                </span>
            </div>

            <Card className="w-full h-full bg-[#fbfcfc] rounded-[30px] border-0">
                <CardContent className="p-[65px]">
                    <div className="flex gap-10">
                        {/* Left Content */}
                        <div className="flex-1 min-w-0">
                            {/* Header */}
                            <div className="mb-10">
                                <div className="flex justify-between items-center mb-5">
                                    <h1 className="text-[28px] font-semibold text-[#262A41] [font-family:'Poppins',sans-serif]">
                                        {resume.title}
                                    </h1>
                                </div>
                                <div className="flex gap-3">
                                    <Button
                                        onClick={toggleSettings}
                                        className="bg-[#101010] hover:bg-[#2D2D2D] text-white rounded-lg px-5 py-2.5 text-sm font-medium [font-family:'Poppins',sans-serif]"
                                    >
                                        Настроить
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Right Sidebar - Settings Panel (conditionally visible) */}
                        {showSettings && (
                            <div className="w-[350px] flex-shrink-0">
                                <div className="p-[30px] bg-[#F9FAFC] rounded-[20px] h-fit">
                                    <h2 className="text-xl font-semibold text-[#262A41] mb-[30px] [font-family:'Poppins',sans-serif]">
                                        Настройки резюме
                                    </h2>

                                    {/* Settings Content */}
                                    <div className="space-y-5">
                                        {resume.settings?.text && (
                                            <div>
                                                <div className="text-sm font-medium text-[#273240] mb-2 [font-family:'Poppins',sans-serif]">
                                                    Сопроводительное письмо
                                                </div>
                                                <div className="text-sm text-[#404852] [font-family:'Poppins',sans-serif]">
                                                    {resume.settings.text}
                                                </div>
                                            </div>
                                        )}

                                        {resume.settings?.salary && (
                                            <div className="flex justify-between items-center pb-5 border-b border-[#E5E8EF]">
                                                <div className="text-[13px] font-medium text-[#273240] tracking-[0.46px] [font-family:'Poppins',sans-serif]">
                                                    Зарплата
                                                </div>
                                                <div className="text-base font-semibold text-[#273240] [font-family:'Poppins',sans-serif]">
                                                    {resume.settings.salary} {resume.settings.currency || '₽'}
                                                </div>
                                            </div>
                                        )}

                                        {resume.settings?.experience && (
                                            <div className="flex justify-between items-center pb-5 border-b border-[#E5E8EF]">
                                                <div className="text-[13px] font-medium text-[#273240] tracking-[0.46px] [font-family:'Poppins',sans-serif]">
                                                    Опыт работы
                                                </div>
                                                <div className="text-base font-semibold text-[#273240] [font-family:'Poppins',sans-serif]">
                                                    {resume.settings.experience}
                                                </div>
                                            </div>
                                        )}

                                        {resume.settings?.employment && (
                                            <div className="flex justify-between items-center pb-5 border-b border-[#E5E8EF]">
                                                <div className="text-[13px] font-medium text-[#273240] tracking-[0.46px] [font-family:'Poppins',sans-serif]">
                                                    Занятость
                                                </div>
                                                <div className="text-base font-semibold text-[#273240] [font-family:'Poppins',sans-serif]">
                                                    {resume.settings.employment}
                                                </div>
                                            </div>
                                        )}

                                        {resume.vacanciesToApply !== null && resume.vacanciesToApply !== undefined && (
                                            <div className="flex justify-between items-center">
                                                <div className="text-[13px] font-medium text-[#273240] tracking-[0.46px] [font-family:'Poppins',sans-serif]">
                                                    Доступно откликов
                                                </div>
                                                <div className="text-base font-semibold text-[#273240] [font-family:'Poppins',sans-serif]">
                                                    {resume.vacanciesToApply}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
