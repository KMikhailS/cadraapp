import React, {type JSX, type ReactNode} from "react";
import {useApi} from "../../hooks/useApi.ts";
import type {UserInfo} from "../../types/auth.types.ts";
import {LoadingSpinner} from "../LoadingSpinner.tsx";
import {Button} from "../ui/button.tsx";

interface LayoutMobileProps {
    children: ReactNode;
}

export const LayoutMobile = ({ children }: LayoutMobileProps): JSX.Element => {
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
    //         // {
    //         //     id: "resume-2",
    //         //     settings: null,
    //         //     title: "Full Stack JavaScript Developer с непреазойденным опытом разработки программ",
    //         //     vacanciesToApply: 18
    //         // },
    //         // {
    //         //     id: "resume-3",
    //         //     settings: null,
    //         //     title: "Senior React Developer",
    //         //     vacanciesToApply: 12
    //         // }
    //     ]
    // };

    return (
        <>
            {React.cloneElement(children as React.ReactElement<any>, { userInfo })}
        </>
    );
};
