import type { FunctionComponent } from "react";
import { Button, Typography, Box, Dialog, DialogTitle, DialogContent, LinearProgress } from "@mui/material";
import { useState } from "react";
import type { Resume, SelectedTariff } from "../../types/auth.types";
import api from "../../services/api";

export type ResumeCardMobileProps = {
    resume: Resume;
    selectedTariff: SelectedTariff | null;
    onConfigure?: () => void;
};

const ResumeCardMobile: FunctionComponent<ResumeCardMobileProps> = ({
    resume,
    selectedTariff,
    onConfigure
}) => {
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
            <Box className="w-full max-w-full box-border bg-white rounded-[20px] p-4 flex flex-col">
                <Typography
                    className="text-[22px] text-black leading-[1.3]"
                    variant="inherit"
                    variantMapping={{ inherit: "h3" }}
                    sx={{ fontFamily: "Raleway", fontWeight: "700", margin: 0, marginTop: "8px", marginBottom: "24px" }}
                >
                    {resume.title}
                </Typography>

                <Box className="flex gap-2 mb-2 w-full">
                    <Button
                        className="flex-1 h-11 min-w-0"
                        disableElevation
                        variant="contained"
                        onClick={handleApply}
                        disabled={resume.vacanciesToApply === 0 || isApplying || isLimitReached}
                        sx={{
                            textTransform: "none",
                            color: "#fff",
                            fontSize: "16px",
                            fontWeight: "500",
                            background: resume.vacanciesToApply === 0 || isApplying || isLimitReached ? "#d1d5db" : "linear-gradient(90deg, #2563eb 0%, #60a5fa 100%)",
                            borderRadius: "8px",
                            "&:hover": {
                                background: resume.vacanciesToApply === 0 || isApplying || isLimitReached ? "#d1d5db" : "linear-gradient(90deg, #2563eb 0%, #60a5fa 100%)",
                                opacity: resume.vacanciesToApply === 0 || isApplying || isLimitReached ? 0.6 : 0.9
                            },
                            height: 44,
                            minWidth: 0,
                            cursor: resume.vacanciesToApply === 0 || isApplying || isLimitReached ? "not-allowed" : "pointer",
                            opacity: resume.vacanciesToApply === 0 || isApplying || isLimitReached ? 0.6 : 1,
                        }}
                    >
                        {isApplying ? 'Отправка...' : 'Откликнуться'}
                    </Button>

                    <Button
                        className="flex-1 h-11 min-w-0"
                        disableElevation
                        variant="contained"
                        onClick={onConfigure}
                        disabled={isApplying}
                        sx={{
                            textTransform: "none",
                            color: "#1a1a1a",
                            fontSize: "16px",
                            fontWeight: "500",
                            background: "#e8f4fd",
                            border: "1px solid #cbd5e1",
                            borderRadius: "8px",
                            "&:hover": {
                                background: "#e8f4fd",
                                opacity: 0.9
                            },
                            height: 44,
                            minWidth: 0,
                            cursor: isApplying ? "not-allowed" : "pointer",
                        }}
                    >
                        Настроить
                    </Button>
                </Box>
            </Box>

            <Dialog
                open={showDialog}
                onClose={() => setShowDialog(false)}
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
        </>
    );
};

export default ResumeCardMobile;
