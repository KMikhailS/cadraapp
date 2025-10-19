import {type FunctionComponent, useState, useEffect} from "react";
import { Typography, Box, Dialog, DialogTitle, DialogContent, Button, LinearProgress } from "@mui/material";
import HamburgerMenu from "./HamburgerMenu";
import type { Resume, SelectedTariff } from "../../types/auth.types";
import api from "../../services/api.ts";

export type ResumeResponseMobileProps = {
    className?: string;
    resume: Resume;
    selectedTariff: SelectedTariff | null;
    onBack: () => void;
};

const ResumeResponseMobile: FunctionComponent<ResumeResponseMobileProps> = ({
    className = "",
    resume: initialResume,
    selectedTariff,
    onBack
}) => {
    const [resume, setResume] = useState<Resume>(initialResume);
    const [isApplying, setIsApplying] = useState(false);
    const [showDialog, setShowDialog] = useState(false);
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState<'searching' | 'applying' | 'error' | 'no_vacancies' | 'completed'>('searching');
    const [foundVacancies, setFoundVacancies] = useState(0);
    const [currentApplying, setCurrentApplying] = useState(0);
    const [errorMessage, setErrorMessage] = useState('');
    const [appliedVacancies, setAppliedVacancies] = useState(0);
    const [isLoadingVacancies, setIsLoadingVacancies] = useState(false);

    useEffect(() => {
        const fetchVacanciesToApply = async () => {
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
    }, [resume.id, resume.vacanciesToApply]);

    const isLimitReached = selectedTariff
        ? selectedTariff.spentResponses >= selectedTariff.maxResponses
        : true;

    const availableResponses = selectedTariff?.availableVacanciesForToday ?? 0;
    const isButtonDisabled = availableResponses === 0 || isApplying || isLimitReached || resume.vacanciesToApply === 0;

    const handleApply = async () => {
        if (isButtonDisabled) return;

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
        <Box
            className={`w-full bg-[#fafafa] min-h-screen flex flex-col ${className}`}
        >
            <Box className="fixed top-5 left-5 z-50">
                <HamburgerMenu />
            </Box>

            <Box className="flex-1 flex flex-col items-center pt-20 pb-6">
                <Box className="w-full px-4 mb-2">
                    <Box
                        className="flex items-center gap-2 cursor-pointer"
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
                                stroke="#3b82f6"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <Typography
                            className="text-[#3b82f6]"
                            variant="inherit"
                            variantMapping={{ inherit: "span" }}
                            sx={{ fontFamily: "Raleway", fontWeight: "600", fontSize: "16px", margin: 0 }}
                        >
                            Назад
                        </Typography>
                    </Box>
                </Box>

                <Box className="w-full px-4 mb-3">
                    <Box className="bg-white rounded-[20px] p-4">
                        <Typography
                            className="text-gray-500"
                            variant="inherit"
                            variantMapping={{ inherit: "p" }}
                            sx={{ fontFamily: "Raleway", fontWeight: "400", fontSize: "16px", margin: 0, marginBottom: "8px" }}
                        >
                            Отклики на резюме
                        </Typography>
                        <Typography
                            className="text-black"
                            variant="inherit"
                            variantMapping={{ inherit: "h1" }}
                            sx={{ fontFamily: "Raleway", fontWeight: "700", fontSize: "20px", margin: 0 }}
                        >
                            {resume.title}
                        </Typography>
                    </Box>
                </Box>

                <Box className="w-full px-4 mb-3">
                    <Box className="bg-white rounded-[20px] p-4 flex flex-col gap-3">
                        <Box className="bg-[#fafafa] rounded-[12px] p-3">
                            <Typography
                                className="text-gray-500"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontFamily: "Raleway", fontWeight: "400", fontSize: "14px", margin: 0, marginBottom: "4px" }}
                            >
                                Количество найденных вакансий
                            </Typography>
                            <Typography
                                className="text-black"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontFamily: "Raleway", fontWeight: "700", fontSize: "24px", margin: 0 }}
                            >
                                {isLoadingVacancies ? 'Получение вакансий...' : resume.vacanciesToApply}
                            </Typography>
                        </Box>

                        <Box className="bg-[#fafafa] rounded-[12px] p-3">
                            <Typography
                                className="text-gray-500"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontFamily: "Raleway", fontWeight: "400", fontSize: "14px", margin: 0, marginBottom: "4px" }}
                            >
                                Доступно откликов сегодня
                            </Typography>
                            <Typography
                                className="text-black"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontFamily: "Raleway", fontWeight: "700", fontSize: "24px", margin: 0 }}
                            >
                                {selectedTariff?.availableVacanciesForToday ?? 0}
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                <Box className="w-full px-4 mb-3">
                    <Box
                        className={`rounded-[20px] p-4 flex items-center justify-center ${
                            isButtonDisabled
                                ? 'bg-gray-300 cursor-not-allowed'
                                : 'bg-[#a3e635] cursor-pointer'
                        }`}
                        onClick={handleApply}
                    >
                        <Typography
                            className={isButtonDisabled ? "text-gray-500" : "text-black"}
                            variant="inherit"
                            variantMapping={{ inherit: "span" }}
                            sx={{ fontFamily: "Raleway", fontWeight: "600", fontSize: "20px", margin: 0 }}
                        >
                            Запустить отправку откликов
                        </Typography>
                    </Box>
                </Box>
            </Box>

            <Dialog
                open={showDialog}
                onClose={(_event, reason) => {
                    if (reason === 'backdropClick' || reason === 'escapeKeyDown') {
                        return;
                    }
                }}
                disableEscapeKeyDown
                maxWidth="sm"
                fullWidth
                sx={{
                    '& .MuiDialog-paper': {
                        width: { xs: '90%', sm: '500px' },
                        maxWidth: '90vw',
                        margin: { xs: 2, sm: 4 }
                    }
                }}
            >
                <DialogTitle>Отправка откликов</DialogTitle>
                <DialogContent>
                    {phase === 'no_vacancies' ? (
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 2 }}>
                            <Typography variant="body1" sx={{ textAlign: 'center' }}>
                                Отправка откликов сегодня не доступна, попробуйте завтра
                            </Typography>
                            <Button
                                variant="contained"
                                onClick={() => setShowDialog(false)}
                                sx={{
                                    textTransform: "none",
                                    color: "#fff",
                                    fontSize: "16px",
                                    background: "#004dff",
                                    borderRadius: "10px",
                                    "&:hover": { background: "#0040cc" },
                                    px: 4,
                                    py: 1
                                }}
                            >
                                OK
                            </Button>
                        </Box>
                    ) : phase === 'completed' ? (
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 2 }}>
                            <Typography variant="body1" sx={{ textAlign: 'center' }}>
                                Количество отправленных откликов {appliedVacancies}
                            </Typography>
                            <Button
                                variant="contained"
                                onClick={() => {
                                    setShowDialog(false);
                                    window.location.reload();
                                }}
                                sx={{
                                    textTransform: "none",
                                    color: "#fff",
                                    fontSize: "16px",
                                    background: "#004dff",
                                    borderRadius: "10px",
                                    "&:hover": { background: "#0040cc" },
                                    px: 4,
                                    py: 1
                                }}
                            >
                                OK
                            </Button>
                        </Box>
                    ) : phase === 'error' ? (
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 2 }}>
                            <Typography variant="body2" color="error" sx={{ mb: 2 }}>
                                {errorMessage}
                            </Typography>
                            <Button
                                variant="contained"
                                onClick={() => {
                                    setShowDialog(false);
                                    window.location.reload();
                                }}
                                sx={{
                                    textTransform: "none",
                                    color: "#fff",
                                    fontSize: "16px",
                                    background: "#004dff",
                                    borderRadius: "10px",
                                    "&:hover": { background: "#0040cc" },
                                    px: 4,
                                    py: 1
                                }}
                            >
                                OK
                            </Button>
                        </Box>
                    ) : (
                        <>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                {phase === 'searching'
                                    ? 'Находим подходящие вакансии'
                                    : `Доступно вакансий для отклика ${foundVacancies}`
                                }
                            </Typography>
                            {phase === 'applying' && (
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                                    <Typography variant="body1" fontWeight="medium" sx={{ minWidth: '2ch', textAlign: 'center' }}>
                                        {currentApplying}
                                    </Typography>
                                    <LinearProgress
                                        variant="determinate"
                                        value={progress}
                                        sx={{
                                            flex: 1,
                                            height: 12,
                                            borderRadius: 1,
                                            backgroundColor: '#e5e7eb',
                                            '& .MuiLinearProgress-bar': {
                                                backgroundColor: '#38bdf8'
                                            }
                                        }}
                                    />
                                    <Typography variant="body1" fontWeight="medium" sx={{ minWidth: '2ch', textAlign: 'center' }}>
                                        {foundVacancies}
                                    </Typography>
                                </Box>
                            )}
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </Box>
    );
};

export default ResumeResponseMobile;
