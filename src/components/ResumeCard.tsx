import {Card, CardContent} from "./ui/card.tsx";
import {Button} from "./ui/button.tsx";
import {type JSX, useState} from "react";
import type {Resume, SelectedTariff} from "../types/auth.types.ts";
import api from "../services/api";
import {Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription} from "./ui/dialog.tsx";
import {Progress} from "./ui/progress.tsx";

interface ResumeCardProps {
    resume: Resume;
    selectedTariff: SelectedTariff | null;
}

export const ResumeCard = ({ resume, selectedTariff }: ResumeCardProps): JSX.Element => {
    const [isApplying, setIsApplying] = useState(false);
    const [showDialog, setShowDialog] = useState(false);
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState<'searching' | 'applying' | 'error' | 'no_vacancies' | 'completed'>('searching');
    const [foundVacancies, setFoundVacancies] = useState(0);
    const [currentApplying, setCurrentApplying] = useState(0);
    const [errorMessage, setErrorMessage] = useState('');
    const [appliedVacancies, setAppliedVacancies] = useState(0);

    const isLimitReached = selectedTariff
        ? selectedTariff.spentResponses >= selectedTariff.maxResponses
        : true;

    const handleApply = async () => {
        if (resume.vacanciesToApply === 0 || isApplying || isLimitReached) return;

        setIsApplying(true);
        setShowDialog(true);
        setProgress(0);
        setPhase('searching');
        setErrorMessage('');

        try {
            // Первый запрос - получение списка вакансий
            const availableResponse = await api.get(`vacancies/available/${resume.id}`);
            const { vacancyIds, vacanciesCount } = availableResponse.data;

            setFoundVacancies(vacanciesCount);

            // Проверка на отсутствие вакансий
            if (vacanciesCount === 0) {
                setPhase('no_vacancies');
                setIsApplying(false);
                return;
            }

            setPhase('applying');
            setProgress(0);
            setCurrentApplying(0);

            // Второй запрос - отправка откликов
            const applyResponse = await api.post(`vacancies/apply/all/${resume.id}`, { vacancyIds });
            const { processId } = applyResponse.data;

            // Функция для проверки статуса процесса
            const checkStatus = async () => {
                try {
                    const statusResponse = await api.get(`vacancies/apply-status/${processId}`);
                    const { status, message, appliedVacancies } = statusResponse.data;

                    if (status === 'PROCESS') {
                        // Обновляем прогресс и количество откликов
                        setCurrentApplying(prev => Math.min(prev + 1, vacanciesCount));
                        setProgress(prev => Math.min(prev + (100 / vacanciesCount), 100));
                        return true; // Продолжаем опрос
                    } else if (status === 'COMPLETED') {
                        // Завершаем процесс успешно
                        setProgress(100);
                        setCurrentApplying(vacanciesCount);
                        setAppliedVacancies(appliedVacancies || 0);
                        setPhase('completed');
                        setIsApplying(false);
                        return false; // Прекращаем опрос
                    } else if (status === 'ERROR') {
                        // Показываем ошибку
                        setPhase('error');
                        setErrorMessage(message || 'Произошла ошибка при отправке откликов');
                        setIsApplying(false);
                        return false; // Прекращаем опрос
                    }
                } catch (error) {
                    console.error('Ошибка при проверке статуса:', error);
                    setPhase('error');
                    setErrorMessage('Произошла ошибка при проверке статуса');
                    setIsApplying(false);
                    return false; // Прекращаем опрос
                }
                return false;
            };

            // Запускаем опрос статуса каждые 4 секунды
            const statusInterval = setInterval(async () => {
                const shouldContinue = await checkStatus();
                if (!shouldContinue) {
                    clearInterval(statusInterval);
                }
            }, 4000);

            // Первая проверка статуса сразу после отправки
            const shouldContinue = await checkStatus();
            if (!shouldContinue) {
                clearInterval(statusInterval);
            }
        } catch (error) {
            console.error('Ошибка при получении списка вакансий или отправке откликов:', error);
            setPhase('error');
            setErrorMessage('Произошла ошибка при обработке запроса');
            setIsApplying(false);
        }
    };

    return (
        <>
            <section className="w-full mb-5">
                <Card className="bg-white border-none rounded-[20px] shadow-[0px_10px_60px_rgba(226,236,249,0.5)]">
                    <CardContent className="p-[30px]">
                        <div className="flex items-center gap-6">
                            {/* Icon */}
                            <div className="w-[84px] h-[84px] rounded-full bg-gradient-to-br from-[#D3FFE7] to-[#EFFFF6] flex items-center justify-center flex-shrink-0">
                                <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7 14H35M7 21H35M7 28H21" stroke="#00AC4F" strokeWidth="2.625" strokeLinecap="round"/>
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

            <Dialog open={showDialog} onOpenChange={setShowDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Отправка откликов</DialogTitle>
                    </DialogHeader>
                    {phase === 'no_vacancies' ? (
                        <div className="flex flex-col items-center gap-4 py-4">
                            <p className="text-center">
                                Отправка откликов сегодня не доступна, попробуйте завтра
                            </p>
                            <Button
                                onClick={() => setShowDialog(false)}
                                className="bg-[#8e7aff] hover:bg-[#8e7aff]/90 text-white px-8 py-2"
                            >
                                OK
                            </Button>
                        </div>
                    ) : phase === 'completed' ? (
                        <div className="flex flex-col items-center gap-4 py-4">
                            <p className="text-center">
                                Количество отправленных откликов {appliedVacancies}
                            </p>
                            <Button
                                onClick={() => {
                                    setShowDialog(false);
                                    window.location.reload();
                                }}
                                className="bg-[#8e7aff] hover:bg-[#8e7aff]/90 text-white px-8 py-2"
                            >
                                OK
                            </Button>
                        </div>
                    ) : phase === 'error' ? (
                        <div className="flex flex-col items-center gap-4 py-4">
                            <p className="text-red-600">{errorMessage}</p>
                            <Button
                                onClick={() => {
                                    setShowDialog(false);
                                    window.location.reload();
                                }}
                                className="bg-[#8e7aff] hover:bg-[#8e7aff]/90 text-white px-8 py-2"
                            >
                                OK
                            </Button>
                        </div>
                    ) : (
                        <>
                            <DialogDescription>
                                {phase === 'searching'
                                    ? 'Находим подходящие вакансии'
                                    : `Доступно вакансий для отклика ${foundVacancies}`
                                }
                            </DialogDescription>
                            {phase === 'applying' && (
                                <div className="flex items-center gap-3 mt-4">
                                    <span className="text-lg font-medium text-gray-700 min-w-[2ch] text-center">
                                        {currentApplying}
                                    </span>
                                    <Progress
                                        value={progress}
                                        className="flex-1 bg-gray-200 h-3 [&>div]:bg-sky-400"
                                    />
                                    <span className="text-lg font-medium text-gray-700 min-w-[2ch] text-center">
                                        {foundVacancies}
                                    </span>
                                </div>
                            )}
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
};
