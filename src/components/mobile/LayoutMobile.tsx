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

    return (
        <>
            {React.cloneElement(children as React.ReactElement<any>, { userInfo })}
        </>
    );
};
