import {Card, CardContent} from "./ui/card.tsx";
import {type JSX} from "react";
import type {Resume, SelectedTariff} from "../types/auth.types.ts";

interface ResumeCardProps {
    resume: Resume;
    selectedTariff: SelectedTariff | null;
    onClick?: () => void;
}

export const ResumeCard = ({ resume, onClick }: ResumeCardProps): JSX.Element => {
    return (
        <section className="w-full mb-5">
            <Card
                className="bg-white border-none rounded-[20px] shadow-[0px_10px_60px_rgba(226,236,249,0.5)] cursor-pointer"
                onClick={onClick}
            >
                <CardContent className="p-[30px]">
                    <div className="flex items-center gap-6">
                        {/* Icon */}
                        <div className="w-[84px] h-[84px] rounded-full bg-gradient-to-br from-[#E6F0FF] to-[#F0F5FF] flex items-center justify-center flex-shrink-0">
                            <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 14H35M7 21H35M7 28H21" stroke="#4169E1" strokeWidth="2.625" strokeLinecap="round"/>
                            </svg>
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                            <h3 className="text-[32px] font-semibold text-[#333333] leading-none [font-family:'Nunito_Sans',Helvetica]">
                                {resume.title}
                            </h3>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </section>
    );
};
