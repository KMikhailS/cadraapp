import { Button } from "./ui/button";
import {type JSX} from "react";
import {AuthService} from "../services/auth.service.ts";
import {useNavigate} from "react-router";

export const HeaderSection = (): JSX.Element => {
    // const {isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleFindJobClick = () => {
        const hhRedirectUrl = AuthService.loginWithHH()
        if (hhRedirectUrl === "") {
            navigate('/search');
        } else {
            window.location.href = hhRedirectUrl;
        }
    };
    const navigationItems = [
        { text: "Главная", isActive: true, action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
        { text: "Как это работает", isActive: false, action: () => {
            const element = document.getElementById('how-it-works');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }},
        { text: "Тарифы", isActive: false, action: () => {
            const element = document.getElementById('pricing');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }},
        { text: "О нас", isActive: false, action: () => {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }},
    ];

    return (
        <header className="w-full h-[85px] relative">
            <div className="flex items-center justify-between w-full px-[137px] py-[43px]">
                {/* Logo */}
                <div className="translate-y-[-1rem] animate-fade-in opacity-0 [font-family:'Nunito_Sans',Helvetica] font-extrabold text-black text-5xl tracking-[0] leading-[normal]">
                    Cadra.Online
                </div>

                {/* Navigation Menu */}
                <nav className="absolute left-1/2 transform -translate-x-1/2 translate-y-[-1rem] animate-fade-in opacity-0 ">
                    <div className="flex items-end gap-10">
                        {navigationItems.map((item, index) => (
                            <div
                                key={index}
                                onClick={item.action}
                                className={`font-normal relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] text-2xl tracking-[0] leading-[normal] cursor-pointer hover:text-[#7b5cdc] ${
                                    item.isActive
                                        ? "font-bold text-[#7b5cdc] underline"
                                        : "text-black"
                                }`}
                            >
                                {item.text}
                            </div>
                        ))}
                    </div>
                </nav>

                {/* Login Button */}
                <div className="translate-y-[-1rem] animate-fade-in opacity-0">
                    <Button 
                        onClick={handleFindJobClick}
                        className="h-[60px] w-[147px] bg-[#111111] rounded-lg border border-solid text-white text-2xl [font-family:'Poppins',Helvetica] font-normal hover:bg-[#333333]"
                    >
                        Вход
                    </Button>
                </div>
            </div>
        </header>
    );
};
