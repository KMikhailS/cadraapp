import {type JSX} from "react";
import React from "react";
import {useSearchParams, Link} from "react-router";
import { Button } from "./ui/button.tsx";
import { Card, CardContent } from "./ui/card.tsx";
import { useEffect } from 'react';
import {HeaderSection} from "./HeaderSection.tsx";
import {HeroSection} from "./HeroSection.tsx";
import {HowItWorksSection} from "./HowItWorksSection.tsx";
import {FooterSection} from "./FooterSection.tsx";
import {useAuth} from "../contexts/AuthContext.tsx";

const pricingPlans = [
    {
        name: "Старт",
        price: "1 999 ₽ за весь период",
        dailyPrice: "199 ₽ / день",
        responses: "500 откликов за период",
        bgColor: "bg-[#288942]",
        description:
            "Тариф для тех, кому важно иметь постоянную поддержку и возможности тонкой настройки поиска",
        features: [
            "Все преимущества «Стандарт» тарифа",
            "50 откликов в сутки",
            "Возможность добавления трёх сопроводительных писем",
        ],
        savings: "Экономия до 40 часов в неделю",
    },
    {
        name: "Продвинутый",
        price: "2 999 ₽ за весь период",
        dailyPrice: "299 ₽ / день",
        responses: "1200 откликов за период",
        bgColor: "bg-[#004cff]",
        description:
            "Тариф для тех, кому важно иметь постоянную поддержку и возможности тонкой настройки поиска",
        features: [
            "Все преимущества «Стандарт» тарифа",
            "100 откликов в сутки",
            "Возможность добавления трёх сопроводительных писем",
        ],
        savings: "Экономия до 40 часов в неделю",
    },
    {
        name: "Премиум",
        price: "5 999 ₽ за весь период",
        dailyPrice: "429 ₽ / день",
        responses: "2800 откликов за период",
        bgColor: "bg-black",
        description:
            "Тариф для тех, кому важно иметь постоянную поддержку и возможности тонкой настройки поиска",
        features: [
            "Все преимущества «Стандарт» тарифа",
            "200 откликов в сутки",
            "Возможность добавления трёх сопроводительных писем",
        ],
        savings: "Экономия до 40 часов в неделю",
    },
];

export const Landing = (): JSX.Element => {
    const { login, isAuthenticated, isLoading, error } = useAuth();
    // const location = useLocation();
    const [searchParams] = useSearchParams();

    // const from = location.state?.from?.pathname || '/dashboard';
    const oauthError = searchParams.get('error');
    const errorMessage = oauthError || error;

    useEffect(() => {
        // Проверяем, не вернулись ли мы с ошибкой OAuth2
        if (oauthError) {
            console.error('OAuth2 error:', errorMessage);
        }
    }, [oauthError]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Проверка аутентификации...</p>
                </div>
            </div>
        );
    }

    // Allow authenticated users to view the landing page
    // No automatic redirect - users can navigate freely

    // const navigate = useNavigate();
    //
    // const handleFindJobClick = () => {
    //     navigate('/login');
    // };

    return (
        <div
            className="bg-transparent grid justify-items-center [align-items:start] w-screen"
            data-model-id="226:640"
        >
            <div className="overflow-hidden bg-[linear-gradient(110deg,rgba(212,234,254,1)_0%,rgba(235,243,245,1)_100%)] w-full min-h-screen flex flex-col">
                {/* Header Section */}
                <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
                    <HeaderSection />
                </div>

                {/* Hero Section */}
                <section className="relative w-full flex items-start justify-between px-30 py-26 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
                    <div className="flex-1 flex flex-col">
                        <HeroSection />
                        {/* CTA Button moved under hero text */}
                        <div className="mt-8">
                            {isAuthenticated ? (
                                <Link to="/dashboard">
                                    <Button className="w-[652px] h-44 bg-[#8e7aff] hover:bg-[#8e7aff]/90 rounded-lg text-white text-[64px] font-normal [font-family:'Space_Grotesk',Helvetica] leading-7">
                                        Dashboard&nbsp;&nbsp;&gt;
                                    </Button>
                                </Link>
                            ) : (
                                <Button
                                    onClick={login}
                                    className="w-[652px] h-44 bg-[#8e7aff] hover:bg-[#8e7aff]/90 rounded-lg text-white text-[64px] font-normal [font-family:'Space_Grotesk',Helvetica] leading-7"
                                >
                                    Найти работу&nbsp;&nbsp;&gt;
                                </Button>
                            )}
                        </div>
                    </div>
                    <div className="flex-1 flex justify-end">
                        <div className="w-[1125px] h-[770px]">
                            <img
                                className="w-full h-full object-cover"
                                alt="Main image"
                                src="images/main.png"
                            />
                        </div>
                    </div>
                </section>

                {/* Company Logos Section */}
                <section className="w-full px-20 py-16 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
                    <div className="text-center mb-12">
                        <h2 className="[font-family:'Nunito_Sans',Helvetica] font-normal text-black text-[40px] tracking-[0] leading-[normal]">
                            КЛИЕНТЫ СADRA УЖЕ ПОЛУЧИЛИ ОФФЕРЫ В ЭТИ КОМПАНИИ
                        </h2>
                    </div>
                    <div className="flex justify-center">
                        <img
                            className="w-[1467px] h-[306px] object-cover"
                            alt="Picture logo company"
                            src="images/company-logo.png"
                        />
                    </div>
                </section>

                {/* How It Works Section */}
                <section id="how-it-works" className="w-full px-50 py-16 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms]">
                    <div className="flex flex-col items-center gap-12 mb-16 w-full">
                        <div className="inline-flex flex-col items-center justify-center gap-[18px] relative flex-[0_0_auto]">
                            <h2 className="relative mt-[-1.00px] [font-family:'Nunito_Sans',Helvetica] font-bold text-[#202224] text-[64px] tracking-[0] leading-[normal] text-center">
                                Как работает сервис
                            </h2>
                        </div>
                    </div>
                    <HowItWorksSection />
                </section>

                {/* Pricing Section */}
                <section id="pricing" className="w-full px-20 py-16 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1000ms]">
                    <div className="flex flex-col items-center gap-12 mb-16 w-full">
                        <div className="inline-flex flex-col items-center justify-center gap-[18px] relative flex-[0_0_auto]">
                            <h2 className="relative mt-[-1.00px] [font-family:'Nunito_Sans',Helvetica] font-bold text-[#202224] text-[64px] tracking-[0] leading-[normal] text-center">
                                Тарифы
                            </h2>
                        </div>
                    </div>

                    <div className="flex justify-center gap-8">
                        {pricingPlans.map((plan) => (
                            <Card
                                key={plan.name}
                                className={`w-[426px] h-[721px] ${plan.bgColor} rounded-[30px] border-0 translate-y-[-1rem] animate-fade-in opacity-0`}
                                // style={{ "--animation-delay": `${1200 + index * 200}ms` }}
                            >
                                <CardContent className="p-0 h-full relative">
                                    <div className="absolute top-[41px] left-1/2 transform -translate-x-1/2 [font-family:'Inter',Helvetica] font-bold text-white text-[32px] tracking-[0] leading-6 whitespace-nowrap text-center">
                                        {plan.name}
                                    </div>

                                    <div className="absolute w-[343px] top-[90px] left-[42px] font-body-text-inter-16-medium font-[number:var(--body-text-inter-16-medium-font-weight)] text-white text-[length:var(--body-text-inter-16-medium-font-size)] tracking-[var(--body-text-inter-16-medium-letter-spacing)] leading-[var(--body-text-inter-16-medium-line-height)] [font-style:var(--body-text-inter-16-medium-font-style)]">
                                        {plan.description}
                                    </div>

                                    <div className="absolute w-[343px] top-[187px] left-[42px] [font-family:'Inter',Helvetica] font-normal text-transparent text-base tracking-[0] leading-4">
                    <span className="font-[number:var(--body-text-inter-16-medium-font-weight)] text-white leading-[var(--body-text-inter-16-medium-line-height)] font-body-text-inter-16-medium [font-style:var(--body-text-inter-16-medium-font-style)] tracking-[var(--body-text-inter-16-medium-letter-spacing)] text-[length:var(--body-text-inter-16-medium-font-size)]">
                      Что входит в тариф:
                      <br />
                    </span>
                                        <span className="font-medium text-white leading-[0.1px]">
                      {plan.features.map((feature, idx) => (
                          <React.Fragment key={idx}>
                              {feature}
                              <br />
                          </React.Fragment>
                      ))}
                    </span>
                                    </div>

                                    <div className="absolute top-[336px] left-[74px] [font-family:'Inter',Helvetica] font-medium text-white text-2xl tracking-[0] leading-6">
                                        {plan.price}
                                    </div>

                                    <div className="absolute top-[403px] left-[65px] [font-family:'Inter',Helvetica] font-medium text-white text-5xl tracking-[0] leading-6 whitespace-nowrap">
                                        {plan.dailyPrice}
                                    </div>

                                    <div className="absolute top-[469px] left-[99px] [font-family:'Inter',Helvetica] font-bold text-white text-sm tracking-[0] leading-6 whitespace-nowrap">
                                        {plan.savings}
                                    </div>

                                    <Button className="absolute top-[532px] left-[25px] w-[375px] bg-white hover:bg-gray-100 text-[#141414] rounded-[10px] h-auto px-4 py-2">
                                        <div className="font-body-text-inter-16-medium font-[number:var(--body-text-inter-16-medium-font-weight)] text-[length:var(--body-text-inter-16-medium-font-size)] text-center tracking-[var(--body-text-inter-16-medium-letter-spacing)] leading-[var(--body-text-inter-16-medium-line-height)] whitespace-nowrap [font-style:var(--body-text-inter-16-medium-font-style)]">
                                            {plan.responses}
                                        </div>
                                    </Button>

                                    <Button className="absolute top-[591px] left-[25px] w-[375px] bg-[#fcc979] hover:bg-[#fcc979]/90 text-neutral-700 rounded-[10px] h-auto px-4 py-2">
                                        <div className="font-body-text-inter-16-medium font-[number:var(--body-text-inter-16-medium-font-weight)] text-[length:var(--body-text-inter-16-medium-font-size)] text-center tracking-[var(--body-text-inter-16-medium-letter-spacing)] leading-[var(--body-text-inter-16-medium-line-height)] whitespace-nowrap [font-style:var(--body-text-inter-16-medium-font-style)]">
                                            Продлить тариф
                                        </div>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Footer Section */}
                <section className="w-full mt-auto translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1800ms]">
                    <div className="w-full px-20 py-8">
                        <img
                            className="w-[1493px] h-0.5 mx-auto mb-8"
                            alt="Line futter"
                            src="https://c.animaapp.com/mev8ed7oJ3OO6m/img/line-futter.svg"
                        />

                        <div className="flex items-center justify-center gap-10 mb-8">
                            <Button
                                variant="link"
                                className="p-0 h-auto text-black text-xl [font-family:'Nunito_Sans',Helvetica] font-normal tracking-[0] leading-[normal] underline"
                            >
                                Оферта на оказание услуг
                            </Button>
                            <Button
                                variant="link"
                                className="p-0 h-auto text-black text-xl [font-family:'Nunito_Sans',Helvetica] font-normal tracking-[0] leading-[normal] underline"
                            >
                                Политика конфиденциальности
                            </Button>
                        </div>
                    </div>

                    <FooterSection />
                </section>
            </div>
        </div>
    );
};
