import { type JSX, useState, useRef, useEffect } from "react";
import type { Resume, UserInfo, SelectedTariff } from "../types/auth.types.ts";
import { Button } from "./ui/button.tsx";
import { Card, CardContent } from "./ui/card.tsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select.tsx";
import { Dialog, DialogContent, DialogTitle } from "./ui/dialog.tsx";
import api from "../services/api.ts";

const EXPERIENCE_OPTIONS = [
    { id: "noExperience", name: "Нет опыта" },
    { id: "between1And3", name: "От 1 года до 3 лет" },
    { id: "between3And6", name: "От 3 до 6 лет" },
    { id: "moreThan6", name: "Более 6 лет" }
];

const EMPLOYMENT_OPTIONS = [
    { id: "full", name: "Полная занятость" },
    { id: "part", name: "Частичная занятость" },
    { id: "project", name: "Проектная работа" },
    { id: "volunteer", name: "Волонтерство" },
    { id: "probation", name: "Стажировка" }
];

const CURRENCY_OPTIONS = [
    { code: "AZN", abbr: "₼", name: "Манаты", in_use: false },
    { code: "BYR", abbr: "Br", name: "Белорусские рубли", in_use: false },
    { code: "EUR", abbr: "€", name: "Евро", in_use: true },
    { code: "GEL", abbr: "₾", name: "Грузинский лари", in_use: false },
    { code: "KGS", abbr: "сом", name: "Кыргызский сом", in_use: false },
    { code: "KZT", abbr: "₸", name: "Тенге", in_use: false },
    { code: "RUR", abbr: "₽", name: "Рубли", in_use: true },
    { code: "UAH", abbr: "₴", name: "Гривны", in_use: false },
    { code: "USD", abbr: "$", name: "Доллары", in_use: true },
    { code: "UZS", abbr: "so'm", name: "Узбекский сум", in_use: false }
].filter(c => c.in_use);

interface ResumeDashboardProps {
    resume: Resume;
    userInfo: UserInfo;
    selectedTariff: SelectedTariff | null;
    onBack: () => void;
}

export const ResumeDashboard = ({
    resume: initialResume,
    userInfo,
    selectedTariff,
    onBack
}: ResumeDashboardProps): JSX.Element => {
    const [resume, setResume] = useState<Resume>(initialResume);
    const [showSettings, setShowSettings] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const textRef = useRef<HTMLInputElement>(null);
    const [salary, setSalary] = useState<string>(resume.settings?.salary || "");
    const [experienceId, setExperienceId] = useState<string>(resume.settings?.experience || "");
    const [employmentId, setEmploymentId] = useState<string>(resume.settings?.employment || "");
    const [currencyCode, setCurrencyCode] = useState<string>(resume.settings?.currency || "");
    const [hasChanges, setHasChanges] = useState(false);
    const [showDialog, setShowDialog] = useState(false);
    const [dialogMessage, setDialogMessage] = useState("");
    const [isError, setIsError] = useState(false);
    const [isLoadingVacancies, setIsLoadingVacancies] = useState(false);
    const [showCompletionDialog, setShowCompletionDialog] = useState(false);
    const [completionCount, setCompletionCount] = useState(0);

    // Application sending states
    const [isApplying, setIsApplying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState<'idle' | 'searching' | 'applying' | 'error' | 'no_vacancies' | 'completed'>('idle');
    const [foundVacancies, setFoundVacancies] = useState(0);
    const [currentApplying, setCurrentApplying] = useState(0);
    const [errorMessage, setErrorMessage] = useState('');
    const [appliedVacancies, setAppliedVacancies] = useState(0);

    // Process control states
    const [processId, setProcessId] = useState<string | null>(null);
    const [vacancyIds, setVacancyIds] = useState<number[]>([]);
    const [isPaused, setIsPaused] = useState(false);
    const statusIntervalRef = useRef<number | null>(null);

    // Получение количества вакансий
    useEffect(() => {
        const fetchVacanciesToApply = async () => {
            console.log("User info " + userInfo.id)
            if (resume.vacanciesToApply === null || resume.vacanciesToApply === undefined) {
                setIsLoadingVacancies(true);
                try {
                    const response = await api.get(`/me/${resume.id}`);
                    const { vacanciesToApply } = response.data;
                    setResume(prev => ({ ...prev, vacanciesToApply }));
                } catch (error) {
                    console.error('Ошибка при получении данных резюме:', error);
                } finally {
                    setIsLoadingVacancies(false);
                }
            }
        };

        fetchVacanciesToApply();
    }, [resume.id, resume.vacanciesToApply, userInfo.id]);

    // Синхронизация полей с данными резюме при изменении resume
    useEffect(() => {
        setSalary(resume.settings?.salary || "");
        setExperienceId(resume.settings?.experience || "");
        setEmploymentId(resume.settings?.employment || "");
        setCurrencyCode(resume.settings?.currency || "");
        if (textRef.current) {
            textRef.current.value = resume.settings?.text || "";
        }
        setHasChanges(false);
    }, [resume]);

    // Проверка наличия изменений
    useEffect(() => {
        const textValue = textRef.current?.value || "";
        const initialText = resume.settings?.text || "";
        const initialSalary = resume.settings?.salary || "";
        const initialExperience = resume.settings?.experience || "";
        const initialEmployment = resume.settings?.employment || "";
        const initialCurrency = resume.settings?.currency || "";

        const changed =
            textValue !== initialText ||
            salary !== initialSalary ||
            experienceId !== initialExperience ||
            employmentId !== initialEmployment ||
            currencyCode !== initialCurrency;

        setHasChanges(changed);
    }, [salary, experienceId, employmentId, currencyCode, resume]);

    const toggleSettings = () => {
        setShowSettings(!showSettings);
    };

    const handleTextChange = () => {
        // Триггер для проверки изменений
        const textValue = textRef.current?.value || "";
        const initialText = resume.settings?.text || "";
        const initialSalary = resume.settings?.salary || "";
        const initialExperience = resume.settings?.experience || "";
        const initialEmployment = resume.settings?.employment || "";
        const initialCurrency = resume.settings?.currency || "";

        const changed =
            textValue !== initialText ||
            salary !== initialSalary ||
            experienceId !== initialExperience ||
            employmentId !== initialEmployment ||
            currencyCode !== initialCurrency;

        setHasChanges(changed);
    };

    const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        // Разрешаем пустую строку
        if (value === "") {
            setSalary("");
            return;
        }

        // Паттерн: только цифры, опциональная точка и максимум 2 цифры после точки
        const regex = /^\d+(\.\d{0,2})?$/;

        if (regex.test(value)) {
            setSalary(value);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await api.post(`/settings/${resume.id}`, {
                text: textRef.current?.value || "",
                experience: experienceId,
                employment: employmentId,
                salary: salary,
                currency: currencyCode
            });
            // Успешно сохранено
            setDialogMessage("Настройки успешно сохранены");
            setIsError(false);
            setShowDialog(true);
        } catch (error) {
            console.error("Ошибка при сохранении настроек:", error);
            setDialogMessage("Ошибка при сохранении настроек");
            setIsError(true);
            setShowDialog(true);
        } finally {
            setIsSaving(false);
        }
    };

    const availableResponses = selectedTariff?.availableVacanciesForToday ?? 0;

    // Cleanup при размонтировании
    useEffect(() => {
        return () => {
            if (statusIntervalRef.current) {
                clearInterval(statusIntervalRef.current);
            }
        };
    }, []);

    // Функция для проверки статуса процесса
    const checkStatus = async (currentProcessId: string, vacanciesCount: number) => {
        try {
            const statusResponse = await api.get(`vacancies/apply-status/${currentProcessId}`);
            const { status, message, appliedVacancies } = statusResponse.data;

            if (status === 'PROCESS') {
                // Обновляем прогресс на основе appliedVacancies
                const applied = appliedVacancies || 0;
                setCurrentApplying(applied);
                const progressValue = vacanciesCount > 0 ? (applied / vacanciesCount) * 100 : 0;
                setProgress(Math.min(progressValue, 100));
                return true; // Продолжаем опрос
            } else if (status === 'COMPLETED') {
                // Получаем финальный статус с точным количеством откликов
                try {
                    const finalStatusResponse = await api.get(`vacancies/final-status/${currentProcessId}`);
                    const { appliedVacancies: finalAppliedVacancies } = finalStatusResponse.data;

                    setProgress(100);
                    setCurrentApplying(finalAppliedVacancies || vacanciesCount);
                    setAppliedVacancies(finalAppliedVacancies || 0);
                    setPhase('completed');
                    setIsApplying(false);
                    setCompletionCount(finalAppliedVacancies || 0);
                    setShowCompletionDialog(true);
                } catch (error) {
                    console.error('Ошибка при получении финального статуса:', error);
                    // В случае ошибки используем данные из текущего ответа
                    setProgress(100);
                    setCurrentApplying(appliedVacancies || vacanciesCount);
                    setAppliedVacancies(appliedVacancies || 0);
                    setPhase('completed');
                    setIsApplying(false);
                    setCompletionCount(appliedVacancies || 0);
                    setShowCompletionDialog(true);
                }
                return false; // Прекращаем опрос
            } else if (status === 'ERROR') {
                // Показываем ошибку
                setPhase('error');
                setErrorMessage(message || 'Произошла ошибка при отправке откликов');
                setDialogMessage('Произошла ошибка при отправке откликов');
                setIsError(true);
                setShowDialog(true);
                setIsApplying(false);
                return false; // Прекращаем опрос
            }
        } catch (error) {
            console.error('Ошибка при проверке статуса:', error);
            setPhase('error');
            setErrorMessage('Произошла ошибка при проверке статуса');
            setDialogMessage('Произошла ошибка при отправке откликов');
            setIsError(true);
            setShowDialog(true);
            setIsApplying(false);
            return false; // Прекращаем опрос
        }
        return false;
    };

    const handleApply = async () => {
        if (isApplying || availableResponses === 0 || resume.vacanciesToApply === 0) return;

        setIsApplying(true);
        setProgress(0);
        setPhase('searching');
        setErrorMessage('');

        try {
            // Первый запрос - получение списка вакансий
            const availableResponse = await api.get(`vacancies/available/${resume.id}`);
            const { vacancyIds: fetchedVacancyIds, vacanciesCount } = availableResponse.data;

            setFoundVacancies(vacanciesCount);
            setVacancyIds(fetchedVacancyIds);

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
            const applyResponse = await api.post(`vacancies/apply/all/${resume.id}`, { vacancyIds: fetchedVacancyIds });
            const { processId: newProcessId } = applyResponse.data;

            setProcessId(newProcessId);

            // Запускаем опрос статуса каждые 4 секунды
            const statusInterval = setInterval(async () => {
                const shouldContinue = await checkStatus(newProcessId, vacanciesCount);
                if (!shouldContinue && statusIntervalRef.current) {
                    clearInterval(statusIntervalRef.current);
                    statusIntervalRef.current = null;
                }
            }, 4000);

            statusIntervalRef.current = statusInterval;

            // Первая проверка статуса сразу после отправки
            const shouldContinue = await checkStatus(newProcessId, vacanciesCount);
            if (!shouldContinue && statusIntervalRef.current) {
                clearInterval(statusIntervalRef.current);
                statusIntervalRef.current = null;
            }
        } catch (error) {
            console.error('Ошибка при получении списка вакансий или отправке откликов:', error);
            setPhase('error');
            setErrorMessage('Произошла ошибка при обработке запроса');
            setDialogMessage('Произошла ошибка при отправке откликов');
            setIsError(true);
            setShowDialog(true);
            setIsApplying(false);
        }
    };

    const handleStop = async () => {
        if (!processId) return;

        try {
            await api.post(`vacancies/apply-status/${processId}`, {
                status: "STOPPED",
                vacancyIds: vacancyIds,
                resumeId: resume.id
            });

            // Остановить интервал опроса
            if (statusIntervalRef.current) {
                clearInterval(statusIntervalRef.current);
                statusIntervalRef.current = null;
            }

            setIsPaused(true);
            setIsApplying(false);
        } catch (error) {
            console.error('Ошибка при остановке отправки:', error);
            setDialogMessage('Ошибка при остановке отправки');
            setIsError(true);
            setShowDialog(true);
        }
    };

    const handleContinue = async () => {
        if (!processId) return;

        try {
            await api.post(`vacancies/apply-status/${processId}`, {
                status: "PROCESS",
                vacancyIds: vacancyIds,
                resumeId: resume.id
            });

            setIsPaused(false);
            setIsApplying(true);

            // Возобновить опрос статуса
            const interval = setInterval(async () => {
                const shouldContinue = await checkStatus(processId, foundVacancies);
                if (!shouldContinue && statusIntervalRef.current) {
                    clearInterval(statusIntervalRef.current);
                    statusIntervalRef.current = null;
                }
            }, 4000);

            statusIntervalRef.current = interval;

            // Первая проверка сразу
            const shouldContinue = await checkStatus(processId, foundVacancies);
            if (!shouldContinue && statusIntervalRef.current) {
                clearInterval(statusIntervalRef.current);
                statusIntervalRef.current = null;
            }
        } catch (error) {
            console.error('Ошибка при продолжении отправки:', error);
            setDialogMessage('Ошибка при продолжении отправки');
            setIsError(true);
            setShowDialog(true);
        }
    };

    const handleComplete = async () => {
        if (!processId) return;

        try {
            await api.post(`vacancies/apply-status/${processId}`, {
                status: "COMPLETED",
                resumeId: resume.id
            });

            // Остановить интервал
            if (statusIntervalRef.current) {
                clearInterval(statusIntervalRef.current);
                statusIntervalRef.current = null;
            }

            // Показать диалог завершения
            setCompletionCount(appliedVacancies || currentApplying);
            setShowCompletionDialog(true);
        } catch (error) {
            console.error('Ошибка при завершении отправки:', error);
            setDialogMessage('Ошибка при завершении отправки');
            setIsError(true);
            setShowDialog(true);
        }
    };

    return (
        <div className="p-8">
            <div
                className="flex items-center gap-2 cursor-pointer mb-6"
                onClick={onBack}
            >
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M12.5 15L7.5 10L12.5 5"
                        stroke="#4169E1"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
                <span
                    className="text-[#4169E1] text-base font-semibold"
                    style={{ fontFamily: 'Raleway' }}
                >
                    Назад
                </span>
            </div>

            <Card className="w-full bg-[#fbfcfc] rounded-[30px] border-0 relative">
                <CardContent className="p-[65px] flex flex-col" style={{ minHeight: '1000px' }}>
                    <div className="mb-auto">
                        {/* Left Content */}
                        <div className="flex-1 min-w-0">
                            {/* Header */}
                            <div className="mb-10">
                                <div className="flex justify-between items-center mb-5">
                                    <h1 className="text-[28px] font-semibold text-[#262A41] [font-family:'Poppins',sans-serif]">
                                        {resume.title}
                                    </h1>
                                </div>
                                <div className="flex gap-3">
                                    <Button
                                        onClick={toggleSettings}
                                        className="bg-[#F5F5F5] hover:bg-[#E5E5E5] text-[#262A41] rounded-lg px-20 py-7 text-[18px] font-medium [font-family:'Poppins',sans-serif] flex items-center gap-2"
                                    >
                                        <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                            <path
                                                d="M19.4 15C19.2669 15.3016 19.2272 15.6362 19.286 15.9606C19.3448 16.285 19.4995 16.5843 19.73 16.82L19.79 16.88C19.976 17.0657 20.1235 17.2863 20.2241 17.5291C20.3248 17.7719 20.3766 18.0322 20.3766 18.295C20.3766 18.5578 20.3248 18.8181 20.2241 19.0609C20.1235 19.3037 19.976 19.5243 19.79 19.71C19.6043 19.896 19.3837 20.0435 19.1409 20.1441C18.8981 20.2448 18.6378 20.2966 18.375 20.2966C18.1122 20.2966 17.8519 20.2448 17.6091 20.1441C17.3663 20.0435 17.1457 19.896 16.96 19.71L16.9 19.65C16.6643 19.4195 16.365 19.2648 16.0406 19.206C15.7162 19.1472 15.3816 19.1869 15.08 19.32C14.7842 19.4468 14.532 19.6572 14.3543 19.9255C14.1766 20.1938 14.0813 20.5082 14.08 20.83V21C14.08 21.5304 13.8693 22.0391 13.4942 22.4142C13.1191 22.7893 12.6104 23 12.08 23C11.5496 23 11.0409 22.7893 10.6658 22.4142C10.2907 22.0391 10.08 21.5304 10.08 21V20.91C10.0723 20.579 9.96512 20.258 9.77251 19.9887C9.5799 19.7194 9.31074 19.5143 9 19.4C8.69838 19.2669 8.36381 19.2272 8.03941 19.286C7.71502 19.3448 7.41568 19.4995 7.18 19.73L7.12 19.79C6.93425 19.976 6.71368 20.1235 6.47088 20.2241C6.22808 20.3248 5.96783 20.3766 5.705 20.3766C5.44217 20.3766 5.18192 20.3248 4.93912 20.2241C4.69632 20.1235 4.47575 19.976 4.29 19.79C4.10405 19.6043 3.95653 19.3837 3.85588 19.1409C3.75523 18.8981 3.70343 18.6378 3.70343 18.375C3.70343 18.1122 3.75523 17.8519 3.85588 17.6091C3.95653 17.3663 4.10405 17.1457 4.29 16.96L4.35 16.9C4.58054 16.6643 4.73519 16.365 4.794 16.0406C4.85282 15.7162 4.81312 15.3816 4.68 15.08C4.55324 14.7842 4.34276 14.532 4.07447 14.3543C3.80618 14.1766 3.49179 14.0813 3.17 14.08H3C2.46957 14.08 1.96086 13.8693 1.58579 13.4942C1.21071 13.1191 1 12.6104 1 12.08C1 11.5496 1.21071 11.0409 1.58579 10.6658C1.96086 10.2907 2.46957 10.08 3 10.08H3.09C3.42099 10.0723 3.742 9.96512 4.0113 9.77251C4.28059 9.5799 4.48572 9.31074 4.6 9C4.73312 8.69838 4.77282 8.36381 4.714 8.03941C4.65519 7.71502 4.50054 7.41568 4.27 7.18L4.21 7.12C4.02405 6.93425 3.87653 6.71368 3.77588 6.47088C3.67523 6.22808 3.62343 5.96783 3.62343 5.705C3.62343 5.44217 3.67523 5.18192 3.77588 4.93912C3.87653 4.69632 4.02405 4.47575 4.21 4.29C4.39575 4.10405 4.61632 3.95653 4.85912 3.85588C5.10192 3.75523 5.36217 3.70343 5.625 3.70343C5.88783 3.70343 6.14808 3.75523 6.39088 3.85588C6.63368 3.95653 6.85425 4.10405 7.04 4.29L7.1 4.35C7.33568 4.58054 7.63502 4.73519 7.95941 4.794C8.28381 4.85282 8.61838 4.81312 8.92 4.68H9C9.29577 4.55324 9.54802 4.34276 9.72569 4.07447C9.90337 3.80618 9.99872 3.49179 10 3.17V3C10 2.46957 10.2107 1.96086 10.5858 1.58579C10.9609 1.21071 11.4696 1 12 1C12.5304 1 13.0391 1.21071 13.4142 1.58579C13.7893 1.96086 14 2.46957 14 3V3.09C14.0013 3.41179 14.0966 3.72618 14.2743 3.99447C14.452 4.26276 14.7042 4.47324 15 4.6C15.3016 4.73312 15.6362 4.77282 15.9606 4.714C16.285 4.65519 16.5843 4.50054 16.82 4.27L16.88 4.21C17.0657 4.02405 17.2863 3.87653 17.5291 3.77588C17.7719 3.67523 18.0322 3.62343 18.295 3.62343C18.5578 3.62343 18.8181 3.67523 19.0609 3.77588C19.3037 3.87653 19.5243 4.02405 19.71 4.21C19.896 4.39575 20.0435 4.61632 20.1441 4.85912C20.2448 5.10192 20.2966 5.36217 20.2966 5.625C20.2966 5.88783 20.2448 6.14808 20.1441 6.39088C20.0435 6.63368 19.896 6.85425 19.71 7.04L19.65 7.1C19.4195 7.33568 19.2648 7.63502 19.206 7.95941C19.1472 8.28381 19.1869 8.61838 19.32 8.92V9C19.4468 9.29577 19.6572 9.54802 19.9255 9.72569C20.1938 9.90337 20.5082 9.99872 20.83 10H21C21.5304 10 22.0391 10.2107 22.4142 10.5858C22.7893 10.9609 23 11.4696 23 12C23 12.5304 22.7893 13.0391 22.4142 13.4142C22.0391 13.7893 21.5304 14 21 14H20.91C20.5882 14.0013 20.2738 14.0966 20.0055 14.2743C19.7372 14.452 19.5268 14.7042 19.4 15Z"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        Настройки
                                    </Button>
                                </div>
                            </div>

                            {/* Vacancy Information Boxes */}
                            <div className="space-y-3 max-w-[550px]">
                                {/* Количество найденных вакансий */}
                                <div className="bg-[#F5F5F5] rounded-[12px] p-3">
                                    <p className="text-[#666666] text-[14px] font-normal [font-family:'Poppins',sans-serif] mb-[4px]">
                                        Количество найденных вакансий
                                    </p>
                                    <p className="text-[#262A41] text-[20px] font-bold [font-family:'Poppins',sans-serif] m-0">
                                        {isLoadingVacancies ? 'Получение вакансий...' : resume.vacanciesToApply}
                                    </p>
                                </div>

                                {/* Доступно откликов сегодня */}
                                <div className="bg-[#F5F5F5] rounded-[12px] p-3">
                                    <p className="text-[#666666] text-[14px] font-normal [font-family:'Poppins',sans-serif] mb-[4px]">
                                        Доступно откликов сегодня
                                    </p>
                                    <p className="text-[#262A41] text-[20px] font-bold [font-family:'Poppins',sans-serif] m-0">
                                        {selectedTariff?.availableVacanciesForToday ?? 0}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Sidebar - Settings Panel (conditionally visible) */}
                    {showSettings && (
                        <div className="absolute top-[65px] right-[65px] w-[600px] z-10">
                            <div className="p-[40px] bg-[#F5F5F5] rounded-[20px] h-fit shadow-sm relative">
                                    {/* Close Button */}
                                    <button
                                        onClick={toggleSettings}
                                        className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer bg-[#F5F5F5]"
                                        aria-label="Закрыть настройки"
                                    >
                                        <svg
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M18 6L6 18M6 6L18 18"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </button>

                                    <h2 className="text-[32px] font-bold text-[#262A41] mb-[40px] [font-family:'Poppins',sans-serif]">
                                        Настройки резюме
                                    </h2>

                                    {/* Settings Input Fields */}
                                    <div className="space-y-8">
                                        {/* Поисковая строка */}
                                        <div>
                                            <label className="text-[18px] font-medium text-[#273240] mb-3 block [font-family:'Poppins',sans-serif]">
                                                Поисковая строка
                                            </label>
                                            <input
                                                ref={textRef}
                                                type="text"
                                                className="w-full px-5 py-4 border border-[#E5E8EF] rounded-xl focus:outline-none focus:border-[#4169E1] [font-family:'Poppins',sans-serif] text-[16px] box-border"
                                                defaultValue={resume.settings?.text || ""}
                                                onChange={handleTextChange}
                                            />
                                        </div>

                                        {/* Опыт работы */}
                                        <div>
                                            <label className="text-[18px] font-medium text-[#273240] mb-3 block [font-family:'Poppins',sans-serif]">
                                                Опыт работы
                                            </label>
                                            <Select value={experienceId || "none"} onValueChange={(value) => setExperienceId(value === "none" ? "" : value)}>
                                                <SelectTrigger className="w-full px-5 py-4 border border-[#E5E8EF] rounded-xl focus:outline-none focus:border-[#4169E1] [font-family:'Poppins',sans-serif] text-[16px] h-auto bg-white">
                                                    <SelectValue placeholder="Выберите опыт работы" />
                                                </SelectTrigger>
                                                <SelectContent className="bg-white">
                                                    <SelectItem value="none" className="[font-family:'Poppins',sans-serif] text-[16px] py-3">
                                                        Не указано
                                                    </SelectItem>
                                                    {EXPERIENCE_OPTIONS.map((option) => (
                                                        <SelectItem key={option.id} value={option.id} className="[font-family:'Poppins',sans-serif] text-[16px] py-3">
                                                            {option.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        {/* Тип занятости */}
                                        <div>
                                            <label className="text-[18px] font-medium text-[#273240] mb-3 block [font-family:'Poppins',sans-serif]">
                                                Тип занятости
                                            </label>
                                            <Select value={employmentId || "none"} onValueChange={(value) => setEmploymentId(value === "none" ? "" : value)}>
                                                <SelectTrigger className="w-full px-5 py-4 border border-[#E5E8EF] rounded-xl focus:outline-none focus:border-[#4169E1] [font-family:'Poppins',sans-serif] text-[16px] h-auto bg-white">
                                                    <SelectValue placeholder="Выберите тип занятости" />
                                                </SelectTrigger>
                                                <SelectContent className="bg-white">
                                                    <SelectItem value="none" className="[font-family:'Poppins',sans-serif] text-[16px] py-3">
                                                        Не указано
                                                    </SelectItem>
                                                    {EMPLOYMENT_OPTIONS.map((option) => (
                                                        <SelectItem key={option.id} value={option.id} className="[font-family:'Poppins',sans-serif] text-[16px] py-3">
                                                            {option.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        {/* Размер заработной платы */}
                                        <div>
                                            <label className="text-[18px] font-medium text-[#273240] mb-3 block [font-family:'Poppins',sans-serif]">
                                                Размер заработной платы
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full px-5 py-4 border border-[#E5E8EF] rounded-xl focus:outline-none focus:border-[#4169E1] [font-family:'Poppins',sans-serif] text-[16px] box-border"
                                                value={salary}
                                                onChange={handleSalaryChange}
                                                placeholder="0.00"
                                            />
                                        </div>

                                        {/* Валюта */}
                                        <div>
                                            <label className="text-[18px] font-medium text-[#273240] mb-3 block [font-family:'Poppins',sans-serif]">
                                                Валюта
                                            </label>
                                            <Select value={currencyCode || "none"} onValueChange={(value) => setCurrencyCode(value === "none" ? "" : value)}>
                                                <SelectTrigger className="w-full px-5 py-4 border border-[#E5E8EF] rounded-xl focus:outline-none focus:border-[#4169E1] [font-family:'Poppins',sans-serif] text-[16px] h-auto bg-white">
                                                    <SelectValue placeholder="Выберите валюту" />
                                                </SelectTrigger>
                                                <SelectContent className="bg-white">
                                                    <SelectItem value="none" className="[font-family:'Poppins',sans-serif] text-[16px] py-3">
                                                        Не указано
                                                    </SelectItem>
                                                    {CURRENCY_OPTIONS.map((option) => (
                                                        <SelectItem key={option.code} value={option.code} className="[font-family:'Poppins',sans-serif] text-[16px] py-3">
                                                            {option.abbr} {option.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        {/* Save Button */}
                                        <Button
                                            onClick={handleSave}
                                            disabled={!hasChanges || isSaving}
                                            className={`w-full rounded-xl px-6 py-6 text-[18px] font-semibold [font-family:'Poppins',sans-serif] disabled:cursor-not-allowed mt-4 ${
                                                hasChanges && !isSaving
                                                    ? "bg-[#4169E1] hover:bg-[#3557C1] text-white"
                                                    : "bg-gray-300 text-gray-500"
                                            }`}
                                        >
                                            {isSaving ? "Сохранение..." : "Сохранить"}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}

                    {/* Progress Container */}
                    {phase !== 'idle' && (
                        <div className="mt-8 mb-4 relative overflow-hidden rounded-[20px]" style={{ height: '80px' }}>
                            {/* Dynamic background based on phase */}
                            <div
                                className={`absolute inset-0 ${
                                    phase === 'completed' ? 'bg-[#a3e635]' :
                                    phase === 'error' ? 'bg-red-500' :
                                    phase === 'no_vacancies' ? 'bg-orange-400' :
                                    'bg-[#F5F5F5]'
                                }`}
                            />

                            {/* Progress bar for applying phase */}
                            {phase === 'applying' && (
                                <div
                                    className="absolute inset-0 bg-gradient-to-r from-[#4169E1] to-[#60a5fa]"
                                    style={{
                                        width: `${progress}%`,
                                        transition: 'width 0.5s ease-out'
                                    }}
                                />
                            )}

                            {/* Content */}
                            <div className="relative h-full flex items-center justify-between px-6">
                                {phase === 'searching' && (
                                    <p className="w-full text-center text-[#262A41] text-[18px] font-semibold [font-family:'Poppins',sans-serif]">
                                        Поиск вакансий...
                                    </p>
                                )}

                                {phase === 'applying' && (
                                    <>
                                        <p className="text-[#262A41] text-[20px] font-bold [font-family:'Poppins',sans-serif] min-w-[60px]">
                                            {currentApplying}
                                        </p>
                                        <p className="flex-1 text-center text-[#262A41] text-[18px] font-semibold [font-family:'Poppins',sans-serif]">
                                            Отправка откликов...
                                        </p>
                                        <p className="text-[#262A41] text-[20px] font-bold [font-family:'Poppins',sans-serif] min-w-[60px] text-right">
                                            {foundVacancies}
                                        </p>
                                    </>
                                )}

                                {phase === 'completed' && (
                                    <p className="w-full text-center text-[#262A41] text-[18px] font-semibold [font-family:'Poppins',sans-serif]">
                                        Отправлено откликов: {appliedVacancies}
                                    </p>
                                )}

                                {phase === 'no_vacancies' && (
                                    <p className="w-full text-center text-[#262A41] text-[18px] font-semibold [font-family:'Poppins',sans-serif]">
                                        Нет доступных откликов сегодня
                                    </p>
                                )}

                                {phase === 'error' && (
                                    <p className="w-full text-center text-white text-[18px] font-semibold [font-family:'Poppins',sans-serif]">
                                        {errorMessage || 'Произошла ошибка'}
                                    </p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Action Buttons Container */}
                    <div className="mt-8 pt-6 pb-6 flex justify-center gap-4 bg-[#F5F5F5] rounded-[20px]">
                        {/* Левая кнопка - Остановить отправку */}
                        {(isApplying || isPaused) && (
                            <Button
                                onClick={handleStop}
                                disabled={isPaused}
                                className={`rounded-xl px-6 py-8 text-[18px] font-semibold [font-family:'Poppins',sans-serif] ${
                                    isPaused
                                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        : 'bg-orange-500 hover:bg-orange-600 text-white'
                                }`}
                                style={{ width: '300px' }}
                            >
                                Остановить отправку
                            </Button>
                        )}

                        {/* Центральная кнопка - Запустить отклики / Продолжить */}
                        {(!isApplying || isPaused) && (
                            <Button
                                onClick={isPaused ? handleContinue : handleApply}
                                disabled={!isPaused && (availableResponses === 0 || resume.vacanciesToApply === 0)}
                                className={`rounded-xl px-6 py-8 text-[18px] font-semibold [font-family:'Poppins',sans-serif] ${
                                    (!isPaused && (availableResponses === 0 || resume.vacanciesToApply === 0))
                                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        : 'bg-[#a3e635] hover:bg-[#b3e900] text-[#262A41]'
                                }`}
                                style={{ width: '300px' }}
                            >
                                {isPaused ? 'Продолжить' : 'Запустить отклики'}
                            </Button>
                        )}

                        {/* Правая кнопка - Завершить отправку */}
                        {(isApplying || isPaused) && (
                            <Button
                                onClick={handleComplete}
                                className="bg-[#4169E1] hover:bg-[#3557C1] text-white rounded-xl px-6 py-8 text-[18px] font-semibold [font-family:'Poppins',sans-serif]"
                                style={{ width: '300px' }}
                            >
                                Завершить отправку
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>

            <Dialog open={showDialog} onOpenChange={(open) => {
                if (!open) {
                    setShowDialog(false);
                    if (phase === 'error') {
                        setPhase('idle');
                    }
                }
            }}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogTitle className="text-center text-xl font-semibold [font-family:'Poppins',sans-serif]">
                        {isError ? "Ошибка" : "Успешно"}
                    </DialogTitle>
                    <div className="flex flex-col items-center gap-4 py-4">
                        <p className={`text-center text-base [font-family:'Poppins',sans-serif] ${isError ? "text-red-500" : "text-gray-700"}`}>
                            {dialogMessage}
                        </p>
                        <Button
                            onClick={() => {
                                setShowDialog(false);
                                if (phase === 'error') {
                                    setPhase('idle');
                                }
                            }}
                            className="bg-[#4169E1] hover:bg-[#3557C1] text-white px-8 py-2 rounded-lg text-base font-medium [font-family:'Poppins',sans-serif]"
                        >
                            OK
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            <Dialog open={showCompletionDialog} onOpenChange={() => {}}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogTitle className="text-center text-xl font-semibold [font-family:'Poppins',sans-serif]">
                        Отправка завершена
                    </DialogTitle>
                    <div className="flex flex-col items-center gap-4 py-4">
                        <p className="text-center text-base [font-family:'Poppins',sans-serif] text-gray-700">
                            Всего отправлено откликов: {completionCount}
                        </p>
                        <Button
                            onClick={() => {
                                setShowCompletionDialog(false);
                                window.location.reload();
                            }}
                            className="bg-[#4169E1] hover:bg-[#3557C1] text-white px-8 py-2 rounded-lg text-base font-medium [font-family:'Poppins',sans-serif]"
                        >
                            OK
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};
