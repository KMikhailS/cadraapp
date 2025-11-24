import type { FunctionComponent } from "react";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router";

const HamburgerMenu: FunctionComponent = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const handleMenuClick = () => {
        setIsOpen(true);
    };

    const handleMenuClose = () => {
        setIsOpen(false);
    };

    const handleMenuItemClick = (action: string) => {
        handleMenuClose();

        switch (action) {
            case 'Резюме':
                navigate('/search');
                break;
            case 'Статистика':
                navigate('/statistics');
                break;
            case 'Профиль':
                navigate('/profile');
                break;
            case 'Тарифы':
                navigate('/subscription');
                break;
            case 'Выход':
                navigate('/');
                break;
        }
    };

    // Не показываем меню на главной странице
    if (location.pathname === '/') {
        return null;
    }

    return (
        <>
            {/* Шапка с логотипом и кнопкой меню */}
            <div className="fixed top-0 left-0 right-0 flex justify-between items-center px-4 py-3 border-b border-gray-200 bg-white z-40">
                <div className="text-gray-400 text-lg font-[Raleway] font-medium">CADRA</div>
                <button
                    onClick={handleMenuClick}
                    className="text-black text-lg font-normal bg-transparent mr-2"
                    aria-label="Открыть меню"
                >
                    Меню
                </button>
            </div>

            {/* Полноэкранное меню */}
            {isOpen && (
                <div className="fixed inset-0 bg-white z-50 flex flex-col">
                    {/* Шапка меню */}
                    <div className="flex justify-between items-center p-3 border-b border-gray-200">
                        <div className="text-gray-400 text-lg font-[Raleway] font-medium">CADRA</div>
                        <button
                            onClick={handleMenuClose}
                            className="text-black text-lg font-normal bg-transparent mr-2"
                        >
                            Закрыть
                        </button>
                    </div>

                    {/* Пункты меню */}
                    <div className="flex flex-col p-6 gap-6 mt-8">
                        <button
                            onClick={() => handleMenuItemClick('Резюме')}
                            className="text-left text-3xl font-bold text-black bg-transparent"
                        >
                            Резюме
                        </button>
                        <button
                            onClick={() => handleMenuItemClick('Статистика')}
                            className="text-left text-3xl font-bold text-black bg-transparent"
                        >
                            Статистика
                        </button>
                        <button
                            onClick={() => handleMenuItemClick('Профиль')}
                            className="text-left text-3xl font-bold text-black bg-transparent"
                        >
                            Профиль
                        </button>
                        <button
                            onClick={() => handleMenuItemClick('Тарифы')}
                            className="text-left text-3xl font-bold text-black bg-transparent"
                        >
                            Тарифы
                        </button>
                        <button
                            onClick={() => handleMenuItemClick('Выход')}
                            className="text-left text-3xl font-bold text-black bg-transparent"
                        >
                            Выход
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default HamburgerMenu;
