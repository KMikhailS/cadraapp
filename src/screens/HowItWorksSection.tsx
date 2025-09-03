import { Card, CardContent } from "../components/ui/card";
import type {JSX} from "react";

export const HowItWorksSection = (): JSX.Element => {
    const steps = [
        {
            title: "Выбираете тариф",
            description: "Определяете подходящий план и подключаете сервис.",
            delay: "0ms",
        },
        {
            title: "Входите через свой профиль hh.ru",
            description:
                "Авторизуетесь через свой профиль hh.ru. Быстро и безопасно.",
            delay: "200ms",
        },
        {
            title: "Настройка рассылки",
            description: "Вакансии подбираются за минуту на основе резюме.",
            delay: "400ms",
        },
        {
            title: "Анализ резюме",
            description:
                "ИИ оценивает резюме и выделяет вакансии с наибольшими шансами",
            delay: "600ms",
        },
        {
            title: "Поиск и отправка откликов",
            description:
                "До 200 автооткликов в день с сопроводительными письмами. Работодатель не заметит разницы.",
            delay: "800ms",
        },
    ];

    return (
        <section className="w-full max-w-[1468px] mx-auto px-4">
            <div className="flex flex-col gap-[55px]">
                {steps.map((step, index) => (
                    <Card
                        key={index}
                        className={`w-full bg-white rounded-[20px] shadow-[0px_4px_4px_#00000040] border-0 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:${step.delay}]`}
                    >
                        <CardContent className="p-0">
                            <div className="px-[99px] py-[35px] md:py-[46px] lg:py-[66px]">
                                <div className="[font-family:'Nunito_Sans',Helvetica] font-normal text-black text-4xl md:text-5xl lg:text-[64px] tracking-[0] leading-[normal]">
                  <span className="font-bold">
                    {index + 1}. {step.title}
                      <br />
                  </span>
                                    <span className="text-3xl md:text-4xl lg:text-5xl">
                    {step.description}
                  </span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
};
