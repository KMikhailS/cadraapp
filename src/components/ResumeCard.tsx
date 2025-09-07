import {Card, CardContent} from "./ui/card.tsx";
import {Button} from "./ui/button.tsx";
import {type JSX} from "react";
import type {Resume} from "../types/auth.types.ts";

interface ResumeCardProps {
    resume: Resume;
}

export const ResumeCard = ({ resume }: ResumeCardProps): JSX.Element => {

    return (
        <section className="w-full">
            <Card className="bg-[#eff8ff] border-none rounded-[10px] h-[147px]">
                <CardContent className="p-0 h-full relative">
                    <div className="flex items-center h-full px-5 py-[25px]">
                        <div className="flex-1 ml-[32px]">
                            <h3 className="[font-family:'Roboto',Helvetica] font-normal text-black text-4xl tracking-[-0.25px] leading-[64px] whitespace-nowrap">
                                {resume.title}
                            </h3>
                        </div>

                        <div className="flex-shrink-0 ml-auto flex flex-col items-center gap-2">
                        <Button 
                                disabled={resume.vacanciesToApply === 0}
                                className={`px-18 py-8 rounded-lg text-xl font-medium ${
                                    resume.vacanciesToApply === 0 
                                        ? "bg-gray-400 cursor-not-allowed text-gray-600" 
                                        : "bg-[#8e7aff] hover:bg-[#8e7aff]/90 text-white"
                                }`}
                            >
                                Откликнуться
                            </Button>
                            <span className="[font-family:'Roboto',Helvetica] font-normal text-black text-sm">
                                Количество вакансий для отклика: {resume.vacanciesToApply}
                            </span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </section>
    );
};
