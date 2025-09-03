import React, {type JSX} from "react";
import { Badge } from "../components/ui/badge";

export const FooterSection = (): JSX.Element => {
    const navigationItems = [
        { text: "Главная", fontFamily: "[font-family:'Space_Grotesk',Helvetica]" },
        {
            text: "Как это работает",
            fontFamily: "[font-family:'Poppins',Helvetica]",
        },
        { text: "Тарифы", fontFamily: "[font-family:'Space_Grotesk',Helvetica]" },
        { text: "Вход", fontFamily: "[font-family:'Space_Grotesk',Helvetica]" },
    ];

    const contactInfo = [
        { text: "Email: info@cadra.online" },
        { text: "Phone: +7(909) 069 18 20" },
    ];

    const organizationInfo = [
        { text: "ИП Риттер Александр Сергеевич" },
        { text: "ОГРНИП 321745600172404" },
        { text: "ИНН 740411696893" },
    ];

    return (
        <footer className="w-full px-4 md:px-[121px] py-0 translate-y-[-1rem] animate-fade-in opacity-0">
            <div className="flex flex-col items-start gap-2.5 w-full">
                <div className="flex flex-col items-start gap-[50px] pt-[55px] pb-[50px] px-4 md:px-[60px] w-full rounded-[45px_45px_0px_0px] bg-white">
                    <div className="flex flex-col items-start gap-[66px] w-full">
                        <nav className="w-full max-w-[855px]">
                            <div className="flex flex-wrap items-center gap-6 md:gap-10">
                                {navigationItems.map((item, index) => (
                                    <button
                                        key={index}
                                        className={`${item.fontFamily} font-normal text-black text-2xl md:text-[32px] tracking-[0] leading-[normal] hover:text-gray-600 transition-colors cursor-pointer translate-y-[-1rem] animate-fade-in opacity-0`}
                                        style={
                                            {
                                                "--animation-delay": `${index * 100}ms`,
                                            } as React.CSSProperties
                                        }
                                    >
                                        {item.text}
                                    </button>
                                ))}
                            </div>
                        </nav>

                        <div className="flex items-start gap-[154px] w-full">
                            <div className="flex flex-col items-start gap-[27px]">
                                <div className="flex flex-col items-start">
                                    <Badge
                                        className="bg-[#7b5cdc] hover:bg-[#6b4cc9] text-white px-[7px] py-2.5 rounded-[7px] font-h-4 font-[number:var(--h-4-font-weight)] text-[length:var(--h-4-font-size)] tracking-[var(--h-4-letter-spacing)] leading-[var(--h-4-line-height)] [font-style:var(--h-4-font-style)] translate-y-[-1rem] animate-fade-in opacity-0"
                                        style={
                                            { "--animation-delay": "400ms" } as React.CSSProperties
                                        }
                                    >
                                        Контакты
                                    </Badge>
                                </div>

                                <div className="flex flex-col items-start gap-5">
                                    {contactInfo.map((contact, index) => (
                                        <div
                                            key={index}
                                            className="font-p font-[number:var(--p-font-weight)] text-black text-[length:var(--p-font-size)] tracking-[var(--p-letter-spacing)] leading-[var(--p-line-height)] [font-style:var(--p-font-style)] translate-y-[-1rem] animate-fade-in opacity-0"
                                            style={
                                                {
                                                    "--animation-delay": `${500 + index * 100}ms`,
                                                } as React.CSSProperties
                                            }
                                        >
                                            {contact.text}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col items-start gap-[27px]">
                                <div className="flex flex-col items-start">
                                    <Badge
                                        className="bg-[#7b5cdc] hover:bg-[#6b4cc9] text-white px-[7px] py-2.5 rounded-[7px] font-h-4 font-[number:var(--h-4-font-weight)] text-[length:var(--h-4-font-size)] tracking-[var(--h-4-letter-spacing)] leading-[var(--h-4-line-height)] [font-style:var(--h-4-font-style)] translate-y-[-1rem] animate-fade-in opacity-0"
                                        style={
                                            { "--animation-delay": "700ms" } as React.CSSProperties
                                        }
                                    >
                                        Организация
                                    </Badge>
                                </div>

                                <div className="flex flex-col items-start gap-5">
                                    {organizationInfo.map((info, index) => (
                                        <div
                                            key={index}
                                            className="font-p font-[number:var(--p-font-weight)] text-black text-[length:var(--p-font-size)] tracking-[var(--p-letter-spacing)] leading-[var(--p-line-height)] [font-style:var(--p-font-style)] translate-y-[-1rem] animate-fade-in opacity-0"
                                            style={
                                                {
                                                    "--animation-delay": `${800 + index * 100}ms`,
                                                } as React.CSSProperties
                                            }
                                        >
                                            {info.text}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
