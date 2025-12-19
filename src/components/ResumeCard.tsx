import {Card, CardContent} from "./ui/card.tsx";
import {type JSX} from "react";
import type {Resume, SelectedTariff} from "../types/auth.types.ts";
import { useVacancyProcess } from "../contexts/VacancyProcessContext";

interface ResumeCardProps {
    resume: Resume;
    selectedTariff: SelectedTariff | null;
    onClick?: () => void;
}

export const ResumeCard = ({ resume, onClick }: ResumeCardProps): JSX.Element => {
    const { hasActiveProcess, state } = useVacancyProcess(resume.id);

    const getPhaseText = () => {
        switch (state.phase) {
            case 'searching':
                return 'Поиск вакансий';
            case 'applying':
                return `Отправка откликов (${state.currentApplying}/${state.foundVacancies})`;
            case 'completed':
                return 'Отправка завершена';
            case 'error':
                return 'Ошибка';
            default:
                return 'Процесс отправки';
        }
    };

    return (
        <section className="w-full mb-5">
            <Card
                className="bg-white border-none rounded-[20px] shadow-[0px_10px_60px_rgba(226,236,249,0.5)] cursor-pointer"
                onClick={onClick}
            >
                <CardContent className="p-[30px]">
                    {hasActiveProcess && (
                        <div
                            className={`mb-4 flex items-center gap-2 px-4 py-2 rounded-lg ${
                                state.isPaused ? 'bg-amber-50 border border-amber-300' : 'bg-blue-50 border border-blue-300'
                            }`}
                        >
                            {!state.isPaused && (
                                <div
                                    className="w-2 h-2 rounded-full bg-blue-500"
                                    style={{
                                        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                                    }}
                                />
                            )}
                            <span
                                className={`text-sm font-medium [font-family:'Poppins',sans-serif] ${
                                    state.isPaused ? 'text-amber-800' : 'text-blue-800'
                                }`}
                            >
                                {state.isPaused ? 'Процесс приостановлен' : getPhaseText()}
                            </span>
                        </div>
                    )}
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
            <style>{`
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }
            `}</style>
        </section>
    );
};
