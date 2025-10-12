import { Card, CardContent } from "./ui/card.tsx";
import type { JSX } from "react";
import type { UserInfo } from "../types/auth.types.ts";

interface ProfileProps {
    userInfo?: UserInfo;
}

export const Profile = ({ userInfo }: ProfileProps): JSX.Element => {
    return (
        <div className="p-8">
            <Card className="w-full h-full bg-[#fbfcfc] rounded-[30px] border-0">
                <CardContent className="p-[65px]">
                    <div className="mb-12">
                        <h1 className="[font-family:'Nunito_Sans',Helvetica] font-bold text-black text-[40px] tracking-[0.30px] leading-[normal]">
                            Профиль
                        </h1>
                    </div>

                    <div className="mb-10">
                        <h2 className="[font-family:'Inter',Helvetica] font-bold text-black text-2xl tracking-[0] leading-6 mb-2">
                            {userInfo?.firstName} {userInfo?.lastName}
                        </h2>
                    </div>

                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <div>
                                <span className="[font-family:'Inter',Helvetica] font-normal text-[#999999] text-base tracking-[0] leading-4 mb-1 block">
                                    ID пользователя
                                </span>
                                <span className="[font-family:'Inter',Helvetica] font-bold text-black text-xl tracking-[0] leading-5">
                                    #{userInfo?.id || "141666067"}
                                </span>
                            </div>
                        </div>

                        <div>
                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#999999] text-base tracking-[0] leading-4 mb-1 block">
                                E-mail
                            </span>
                            <span className="[font-family:'Inter',Helvetica] font-bold text-black text-xl tracking-[0] leading-5">
                                {userInfo?.email || "oneritter@gmail.com"}
                            </span>
                        </div>

                        <div>
                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#999999] text-base tracking-[0] leading-4 mb-1 block">
                                Номер телефона
                            </span>
                            <span className="[font-family:'Inter',Helvetica] font-bold text-black text-xl tracking-[0] leading-5">
                                {userInfo?.phone || "Не добавлен"}
                            </span>
                        </div>

                        <div className="flex justify-between items-center">
                            <div>
                                <span className="[font-family:'Inter',Helvetica] font-normal text-[#999999] text-base tracking-[0] leading-4 mb-1 block">
                                    Текущий тариф
                                </span>
                                <span className="[font-family:'Inter',Helvetica] font-bold text-black text-xl tracking-[0] leading-5">
                                    {userInfo?.selectedTariff?.title || "Подписка отсутствует"}
                                </span>
                            </div>
                            <button className="px-4 py-2 bg-[#5e47d2] hover:bg-[#5e47d2]/90 rounded-full">
                                <span className="[font-family:'Inter',Helvetica] font-medium text-white text-base tracking-[0] leading-4">
                                    Изменить подписку
                                </span>
                            </button>
                        </div>

                        <div>
                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#999999] text-base tracking-[0] leading-4 mb-1 block">
                                Доступно откликов на сегодня
                            </span>
                            <span className="[font-family:'Inter',Helvetica] font-bold text-black text-xl tracking-[0] leading-5">
                                {!userInfo?.selectedTariff?.availableVacanciesForToday || userInfo?.selectedTariff?.availableVacanciesForToday === 0
                                    ? "Отклики не доступны. Попробуйте завтра"
                                    : userInfo?.selectedTariff?.availableVacanciesForToday}
                            </span>
                        </div>

                        <div>
                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#999999] text-base tracking-[0] leading-4 mb-1 block">
                                Доступно откликов всего
                            </span>
                            <span className="[font-family:'Inter',Helvetica] font-bold text-black text-xl tracking-[0] leading-5">
                                {!userInfo?.selectedTariff?.maxResponses || userInfo?.selectedTariff?.maxResponses === 0
                                    ? "Отклики не доступны"
                                    : (userInfo.selectedTariff.maxResponses - (userInfo.selectedTariff.spentResponses || 0))}
                            </span>
                        </div>

                    </div>
                </CardContent>
            </Card>
        </div>
    );
};