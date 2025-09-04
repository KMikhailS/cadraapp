import { Button } from "./ui/button";
import type {JSX} from "react";
import { Link } from "react-router";
import { useAuth } from "../contexts/AuthContext";

export const HeaderSection = (): JSX.Element => {
    const { isAuthenticated, login } = useAuth();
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
        { text: "О нас", isActive: false },
    ];

    return (
        <header className="w-full h-[100px] relative">
            <div className="flex items-center w-full px-[117px] pt-[75px] pb-[23px] relative">
                {/* Logo */}
                <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms] [font-family:'Nunito_Sans',Helvetica] font-extrabold text-black text-5xl tracking-[0] leading-[normal]">
                    Cadra.Online
                </div>

                {/* Navigation Menu */}
                <nav className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] absolute left-1/2 transform -translate-x-1/2">
                    <div className="flex items-end gap-10">
                        {navigationItems.map((item, index) => (
                            <div
                                key={index}
                                onClick={item.action}
                                className={`font-normal relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] text-2xl tracking-[0] leading-[normal] cursor-pointer transition-colors hover:text-[#7b5cdc] ${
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

                {/* Login/Dashboard Button */}
                <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms] absolute right-70">
                    {isAuthenticated ? (
                        <Link to="/dashboard">
                            <Button className="h-[60px] w-[147px] bg-[#111111] rounded-lg border border-solid text-white text-2xl [font-family:'Poppins',Helvetica] font-normal hover:bg-[#333333] transition-colors">
                                Dashboard
                            </Button>
                        </Link>
                    ) : (
                        <Button 
                            onClick={login}
                            className="h-[60px] w-[147px] bg-[#111111] rounded-lg border border-solid text-white text-2xl [font-family:'Poppins',Helvetica] font-normal hover:bg-[#333333] transition-colors"
                        >
                            Вход
                        </Button>
                    )}
                </div>
            </div>
        </header>
    );
};
